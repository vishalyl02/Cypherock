#pragma once
#include <vector>
#include <cstdint>
#include <string>

extern "C" {
#include "bignum.h"
#include "ecdsa.h"
#include "secp256k1.h"
#include "rand.h"
#include "sha2.h"
}

class CryptoUtils {
public:
    static std::vector<uint8_t> generateRandomScalar();
    static std::vector<uint8_t> scalarMulMod(const std::vector<uint8_t>& a, const std::vector<uint8_t>& b);
    static std::vector<uint8_t> scalarAddMod(const std::vector<uint8_t>& a, const std::vector<uint8_t>& b);
    static std::vector<uint8_t> scalarSubMod(const std::vector<uint8_t>& a, const std::vector<uint8_t>& b);
    static std::vector<uint8_t> scalarNeg(const std::vector<uint8_t>& a);
    static std::vector<uint8_t> sha256(const std::vector<uint8_t>& data);
    static std::string toHex(const std::vector<uint8_t>& data);

    static const uint8_t CURVE_ORDER[32];
};