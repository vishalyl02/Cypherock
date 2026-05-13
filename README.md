# Cypherock COT Assignment — MtA Protocol with Correlated Oblivious Transfer

## Overview

This project implements the **Multiplicative-to-Additive (MtA) share conversion protocol** using **Correlated Oblivious Transfer (CoT)** as described in Appendix A.3.1, A.3.2, and A.3.3 of the referenced COT paper.

The system consists of:
- A **C++ TCP Server** (using Boost ASIO, trezor-crypto, nanopb)
- A **TypeScript/Node.js TCP Client** (using net, crypto, protobufjs)

Both parties hold a random multiplicative share. After running the CoT-based MtA protocol, each party ends up with an additive share such that:

```
α + β ≡ a × b (mod n)
```

where `a` is the client's share, `b` is the server's share, `α` is the client's additive output, `β` is the server's additive output, and `n` is the secp256k1 curve order.

---

## Project Structure

```
cypherock-cot/
├── server/                        # C++ Server
│   ├── CMakeLists.txt
│   ├── src/
│   │   ├── main.cpp               # Entry point
│   │   ├── server.h / server.cpp  # TCP server (Boost ASIO)
│   │   ├── cot.h / cot.cpp        # CoT/MtA protocol logic
│   │   ├── crypto_utils.h / .cpp  # secp256k1 crypto helpers
│   │   └── proto/
│   │       ├── messages.proto     # Protocol buffer definitions
│   │       ├── messages.pb.c      # Generated nanopb C source
│   │       └── messages.pb.h      # Generated nanopb C header
│   ├── libs/
│   │   ├── trezor-crypto/         # Trezor crypto library
│   │   └── nanopb/                # Nanopb library
│   └── build/                     # CMake build output
│
├── client/                        # TypeScript Client
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── main.ts                # Entry point
│       ├── client.ts              # TCP client (net module)
│       ├── cot.ts                 # CoT/MtA protocol logic
│       ├── crypto_utils.ts        # secp256k1 crypto helpers
│       └── proto/
│           ├── messages.proto     # Protocol buffer definitions
│           ├── messages_pb.js     # Generated protobufjs JS
│           └── messages_pb.d.ts   # Generated TypeScript types
│
└── README.md
```

---

## Protocol Description

### Background

The MtA (Multiplicative-to-Additive) protocol converts multiplicative shares to additive shares without revealing the original values. This is a fundamental building block in threshold ECDSA schemes.

### CoT-based MtA (Appendix A.3.1 – A.3.3)

**Setup:**
- Client holds random scalar `a ∈ Zn`
- Server holds random scalar `b ∈ Zn`
- Goal: compute `α, β` such that `α + β = a·b mod n`

**Protocol Rounds:**

```
Round 1  Server → Client   OT Setup (public key, random seed)
Round 2  Client → Server   OT Response (encrypted values per bit of a)
Round 3  Server → Client   Server's additive share β
         Client computes   Client's additive share α
```

**Verification:**
```
(α + β) mod n == (a × b) mod n  ✓
```

---

## Dependencies

### Server (C++)
| Dependency | Purpose | Source |
|---|---|---|
| Boost ASIO | TCP networking | `brew install boost` |
| trezor-crypto | secp256k1 operations | Cloned via git |
| nanopb | Protocol buffers | Cloned via git |
| CMake | Build system | `brew install cmake` |

### Client (TypeScript/Node.js)
| Dependency | Purpose |
|---|---|
| `net` (built-in) | TCP networking |
| `crypto` (built-in) | Cryptographic operations |
| `protobufjs` | Protocol buffer serialization |
| `typescript` | Language |
| `ts-node` | Run TypeScript directly |

---

## Prerequisites

- macOS (Apple Silicon or Intel)
- Homebrew installed
- Node.js v18+ installed
- Python 3.11+ (for nanopb generator)
- CMake 3.15+
- Boost libraries

### Install system dependencies (macOS)
```bash
brew install cmake boost
```

---

## Build Instructions

### 1. Clone dependencies
```bash
cd server/libs
git clone https://github.com/trezor/trezor-crypto
git clone https://github.com/nanopb/nanopb
cd ../..
```

### 2. Generate nanopb proto files (server)
```bash
pip3 install --upgrade protobuf

python3 server/libs/nanopb/generator/nanopb_generator.py \
  -I server/src/proto \
  -D server/src/proto \
  server/src/proto/messages.proto
```

### 3. Build the C++ server
```bash
cd server
mkdir -p build && cd build
cmake ..
make
```

### 4. Install client dependencies
```bash
cd client
npm install
npm install protobufjs-cli
```

### 5. Generate protobufjs files (client)
```bash
cd client
./node_modules/.bin/pbjs -t static-module -w commonjs \
  -o src/proto/messages_pb.js \
  src/proto/messages.proto

./node_modules/.bin/pbts \
  -o src/proto/messages_pb.d.ts \
  src/proto/messages_pb.js
```

---

## Run Instructions

Open **two terminal windows**.

### Terminal 1 — Start the Server
```bash
cd server/build
./server
```

Expected output:
```
[Server] Listening on port 12345
[Server] Client connected
[Server] Multiplicative share b: 3f2a1b8c... (32 bytes)
[Server] Additive share β:       8c4d2e9f... (32 bytes)
```

### Terminal 2 — Start the Client
```bash
cd client
npx ts-node src/main.ts
```

Expected output:
```
[Client] Connected to server
[Client] Multiplicative share a: 7e9f3a2d... (32 bytes)
[Client] Additive share α:       1a2b3c4d... (32 bytes)
[Client] Verification: α + β ≡ a × b (mod n) ✓
```

---

## Cryptographic Details

- **Curve:** secp256k1
- **Field size:** 256 bits (32 bytes)
- **Curve order n:** `0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141`
- **Random inputs:** Generated using cryptographically secure RNG, validated to be `< n`
- **Hash function:** SHA-256 (used internally in OT)
- **OT type:** Correlated OT (CoT) as per paper Appendix A.3.2

---

## Protocol Buffer Messages

```protobuf
syntax = "proto2";

message OTSetup {
    required bytes public_key = 1;
    required bytes random_seed = 2;
}

message OTResponse {
    repeated bytes encrypted_values = 1;
}

message ShareResult {
    required bytes server_share = 1;
}
```

---

## Design Patterns Used

- **Session pattern** — Each TCP connection is a self-contained session object
- **State machine** — Protocol steps managed via step counter
- **RAII** — Resources managed via C++ constructors/destructors
- **Encapsulation** — CoT logic isolated in dedicated class on both sides
- **Single Responsibility** — CryptoUtils, CoTProtocol, Server/Client are separate classes

---

## Verification

After both programs run, the following must hold:

```
(client_additive_share + server_additive_share) mod n
    == (client_mult_share × server_mult_share) mod n
```

The client prints `✓` if verification passes.

---

## References

- COT Paper — Appendix A.3.1, A.3.2, A.3.3
- [Boost ASIO Documentation](https://www.boost.org/doc/libs/release/libs/asio/)
- [trezor-crypto](https://github.com/trezor/trezor-crypto)
- [nanopb](https://github.com/nanopb/nanopb)
- [protobufjs](https://www.npmjs.com/package/protobufjs)
- [Reference video — Oblivious Transfer](https://www.youtube.com/watch?v=hP22X0T_-s4)
