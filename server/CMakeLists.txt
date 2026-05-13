cmake_minimum_required(VERSION 3.15)
project(cypherock_server)

set(CMAKE_CXX_STANDARD 17)

if(APPLE)
    set(BOOST_ROOT /opt/homebrew)
    set(Boost_NO_SYSTEM_PATHS ON)
    include_directories(/opt/homebrew/include)
    link_directories(/opt/homebrew/lib)
endif()

find_package(Boost 1.90 REQUIRED)

set(TREZOR_SOURCES
    libs/trezor-crypto/bignum.c
    libs/trezor-crypto/ecdsa.c
    libs/trezor-crypto/secp256k1.c
    libs/trezor-crypto/rand.c
    libs/trezor-crypto/sha2.c
    libs/trezor-crypto/sha3.c
    libs/trezor-crypto/hmac.c
    libs/trezor-crypto/hmac_drbg.c
    libs/trezor-crypto/memzero.c
    libs/trezor-crypto/ripemd160.c
    libs/trezor-crypto/base58.c
    libs/trezor-crypto/hasher.c
    libs/trezor-crypto/blake256.c
    libs/trezor-crypto/blake2b.c
    libs/trezor-crypto/groestl.c
    libs/trezor-crypto/address.c
    libs/trezor-crypto/rfc6979.c
)

set(NANOPB_SOURCES
    libs/nanopb/pb_encode.c
    libs/nanopb/pb_decode.c
    libs/nanopb/pb_common.c
    src/proto/messages.pb.c
)

add_executable(server
    src/main.cpp
    src/server.cpp
    src/crypto_utils.cpp
    src/cot.cpp
    ${TREZOR_SOURCES}
    ${NANOPB_SOURCES}
)

target_include_directories(server PRIVATE
    ${Boost_INCLUDE_DIRS}
    libs/trezor-crypto
    libs/nanopb
    src/proto
    src
)

target_link_libraries(server pthread)
