#pragma once
#include <vector>
#include <string>
#include <array>
#include "crypto_utils.h"

extern "C" {
#include "ecdsa.h"
#include "secp256k1.h"
}

struct OTRound {
    std::vector<uint8_t> a;
    std::vector<uint8_t> A;
    std::vector<uint8_t> Ui;
    std::vector<uint8_t> m1;
    std::vector<uint8_t> e0;
    std::vector<uint8_t> e1;
};

class CoTProtocol {
public:
    void init();
    std::vector<uint8_t> createSetupMessage();
    std::vector<uint8_t> processClientResponse(const std::vector<uint8_t>& data);
    std::string getMultShareHex() const;
    std::string getAdditiveShareHex() const;

private:
    std::vector<uint8_t> x_;
    std::vector<uint8_t> beta_;
    std::array<OTRound, 256> rounds_;

    std::vector<uint8_t> encryptOT(const std::vector<uint8_t>& key, const std::vector<uint8_t>& msg);
    std::vector<uint8_t> decryptOT(const std::vector<uint8_t>& key, const std::vector<uint8_t>& ciphertext);
    std::vector<uint8_t> pointX(const std::vector<uint8_t>& point);
    std::vector<uint8_t> scalarMulPoint(const std::vector<uint8_t>& scalar, const std::vector<uint8_t>& point);
};
