#include "cot.h"
#include <stdexcept>
#include <cstring>
#include <iostream>

extern "C" {
#include "secp256k1.h"
#include "ecdsa.h"
#include "bignum.h"
}

std::vector<uint8_t> CoTProtocol::encryptOT(
    const std::vector<uint8_t>& key,
    const std::vector<uint8_t>& msg)
{
    auto hk = CryptoUtils::sha256(key);
    std::vector<uint8_t> out(32);
    for (int i = 0; i < 32; i++) out[i] = hk[i] ^ msg[i];
    return out;
}

std::vector<uint8_t> CoTProtocol::decryptOT(
    const std::vector<uint8_t>& key,
    const std::vector<uint8_t>& ciphertext)
{
    return encryptOT(key, ciphertext);
}

std::vector<uint8_t> CoTProtocol::pointX(const std::vector<uint8_t>& point) {
    if (point.size() == 33)
        return std::vector<uint8_t>(point.begin() + 1, point.end());
    if (point.size() == 65)
        return std::vector<uint8_t>(point.begin() + 1, point.begin() + 33);
    throw std::runtime_error("Invalid point size");
}

std::vector<uint8_t> CoTProtocol::scalarMulPoint(
    const std::vector<uint8_t>& scalar,
    const std::vector<uint8_t>& compressedPoint)
{
    const ecdsa_curve* curve = &secp256k1;
    curve_point P, R;
    uint8_t pub[65];
    if (!ecdsa_uncompress_pubkey(curve, compressedPoint.data(), pub))
        throw std::runtime_error("Failed to decompress point");
    bn_read_be(pub + 1,  &P.x);
    bn_read_be(pub + 33, &P.y);
    bignum256 sc;
    bn_read_be(scalar.data(), &sc);
    point_multiply(curve, &sc, &P, &R);
    std::vector<uint8_t> out(33);
    out[0] = 0x02 | (bn_is_odd(&R.y) ? 1 : 0);
    bn_write_be(&R.x, out.data() + 1);
    return out;
}

void CoTProtocol::init() {
    x_ = CryptoUtils::generateRandomScalar();
    std::cout << "Server multiplicative share x: "
              << CryptoUtils::toHex(x_) << std::endl;
}

std::vector<uint8_t> CoTProtocol::createSetupMessage() {
    const ecdsa_curve* curve = &secp256k1;
    std::vector<uint8_t> msg;
    msg.reserve(256 * 33);

    for (int i = 0; i < 256; i++) {
        rounds_[i].a  = CryptoUtils::generateRandomScalar();
        rounds_[i].Ui = CryptoUtils::generateRandomScalar();
        rounds_[i].m1 = CryptoUtils::scalarAddMod(rounds_[i].Ui, x_);

        curve_point Apt;
        bignum256 sc;
        bn_read_be(rounds_[i].a.data(), &sc);
        scalar_multiply(curve, &sc, &Apt);

        std::vector<uint8_t> A(33);
        A[0] = 0x02 | (bn_is_odd(&Apt.y) ? 1 : 0);
        bn_write_be(&Apt.x, A.data() + 1);
        rounds_[i].A = A;

        msg.insert(msg.end(), A.begin(), A.end());
    }
    return msg;
}

std::vector<uint8_t> CoTProtocol::processClientResponse(
    const std::vector<uint8_t>& data)
{
    if (data.size() != 256 * 33)
        throw std::runtime_error("Invalid client response size");

    const ecdsa_curve* curve = &secp256k1;
    bignum256 U;
    bn_zero(&U);

    for (int i = 0; i < 256; i++) {
        std::vector<uint8_t> B(data.begin() + i*33, data.begin() + i*33 + 33);

        // k0 = (a * B).x
        auto aB = scalarMulPoint(rounds_[i].a, B);
        auto k0 = pointX(aB);



        std::vector<uint8_t> negA = rounds_[i].A;
        negA[0] ^= 0x01;


        curve_point Bpt, negApt;
        uint8_t bPub[65], naPub[65];
        ecdsa_uncompress_pubkey(curve, B.data(), bPub);
        ecdsa_uncompress_pubkey(curve, negA.data(), naPub);
        bn_read_be(bPub  + 1,  &Bpt.x);
        bn_read_be(bPub  + 33, &Bpt.y);
        bn_read_be(naPub + 1,  &negApt.x);
        bn_read_be(naPub + 33, &negApt.y);

      
        point_add(curve, &Bpt, &negApt);

        std::vector<uint8_t> BminusA(33);
        BminusA[0] = 0x02 | (bn_is_odd(&negApt.y) ? 1 : 0);
        bn_write_be(&negApt.x, BminusA.data() + 1);

        auto aBminusA = scalarMulPoint(rounds_[i].a, BminusA);
        auto k1 = pointX(aBminusA);

        rounds_[i].e0 = encryptOT(k0, rounds_[i].Ui);
        rounds_[i].e1 = encryptOT(k1, rounds_[i].m1);


        bignum256 Ui_bn;
        bn_read_be(rounds_[i].Ui.data(), &Ui_bn);

        uint8_t pow2bytes[32] = {};
        int byteIdx = 31 - (i / 8);
        int bitIdx  = i % 8;
        pow2bytes[byteIdx] = (uint8_t)(1 << bitIdx);

        bignum256 pow2;
        bn_read_be(pow2bytes, &pow2);
        bn_multiply(&pow2, &Ui_bn, &curve->order);
        bn_mod(&Ui_bn, &curve->order);
        bn_addmod(&U, &Ui_bn, &curve->order);
    }

    // beta = -U mod n
    bignum256 negU;
    bn_zero(&negU);
    if (!bn_is_zero(&U)) {
        negU = secp256k1.order;
        bn_subtract(&negU, &U, &negU);
    }

    beta_.resize(32);
    bn_write_be(&negU, beta_.data());

    std::vector<uint8_t> resp;
    resp.reserve(256 * 64);
    for (int i = 0; i < 256; i++) {
        resp.insert(resp.end(), rounds_[i].e0.begin(), rounds_[i].e0.end());
        resp.insert(resp.end(), rounds_[i].e1.begin(), rounds_[i].e1.end());
    }
    return resp;
}

std::string CoTProtocol::getMultShareHex() const {
    return CryptoUtils::toHex(x_);
}

std::string CoTProtocol::getAdditiveShareHex() const {
    return CryptoUtils::toHex(beta_);
}
