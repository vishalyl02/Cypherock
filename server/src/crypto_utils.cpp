#include "crypto_utils.h"
#include <sstream>
#include <iomanip>
#include <stdexcept>

const uint8_t CryptoUtils::CURVE_ORDER[32] = {
    0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,
    0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFE,
    0xBA,0xAE,0xDC,0xE6,0xAF,0x48,0xA0,0x3B,
    0xBF,0xD2,0x5E,0x8C,0xD0,0x36,0x41,0x41
};

std::vector<uint8_t> CryptoUtils::generateRandomScalar() {
    bignum256 result;
    const ecdsa_curve* curve = &secp256k1;
    do {
        uint8_t buf[32];
        random_buffer(buf, 32);
        bn_read_be(buf, &result);
    } while (!bn_is_less(&result, &curve->order));
    
    std::vector<uint8_t> out(32);
    bn_write_be(&result, out.data());
    return out;
}

std::vector<uint8_t> CryptoUtils::scalarMulMod(const std::vector<uint8_t>& a, const std::vector<uint8_t>& b) {
    const ecdsa_curve* curve = &secp256k1;
    bignum256 ba, bb;
    bn_read_be(a.data(), &ba);
    bn_read_be(b.data(), &bb);
    bn_multiply(&ba, &bb, &curve->order);
    bn_mod(&bb, &curve->order);
    std::vector<uint8_t> out(32);
    bn_write_be(&bb, out.data());
    return out;
}

std::vector<uint8_t> CryptoUtils::scalarAddMod(const std::vector<uint8_t>& a, const std::vector<uint8_t>& b) {
    const ecdsa_curve* curve = &secp256k1;
    bignum256 ba, bb;
    bn_read_be(a.data(), &ba);
    bn_read_be(b.data(), &bb);
    bn_addmod(&ba, &bb, &curve->order);
    std::vector<uint8_t> out(32);
    bn_write_be(&ba, out.data());
    return out;
}

std::vector<uint8_t> CryptoUtils::scalarSubMod(const std::vector<uint8_t>& a, const std::vector<uint8_t>& b) {
    const ecdsa_curve* curve = &secp256k1;
    bignum256 ba, bb;
    bn_read_be(a.data(), &ba);
    bn_read_be(b.data(), &bb);
    bn_subtractmod(&ba, &bb, &ba, &curve->order);
    bn_fast_mod(&ba, &curve->order);
    std::vector<uint8_t> out(32);
    bn_write_be(&ba, out.data());
    return out;
}

std::vector<uint8_t> CryptoUtils::scalarNeg(const std::vector<uint8_t>& a) {
    std::vector<uint8_t> zero(32, 0);
    return scalarSubMod(zero, a);
}

std::vector<uint8_t> CryptoUtils::sha256(const std::vector<uint8_t>& data) {
    std::vector<uint8_t> out(32);
    SHA256_CTX ctx;
    sha256_Init(&ctx);
    sha256_Update(&ctx, data.data(), data.size());
    sha256_Final(&ctx, out.data());
    return out;
}

std::string CryptoUtils::toHex(const std::vector<uint8_t>& data) {
    std::ostringstream ss;
    for (auto b : data) ss << std::hex << std::setw(2) << std::setfill('0') << (int)b;
    return ss.str();
}