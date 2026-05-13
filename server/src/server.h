#pragma once
#include <boost/asio.hpp>
#include <memory>
#include <vector>
#include "cot.h"

using boost::asio::ip::tcp;

class Session : public std::enable_shared_from_this<Session> {
public:
    explicit Session(tcp::socket socket);
    void start();

private:
    void doReadHeader();
    void doReadBody(uint32_t len);
    void processMessage(const std::vector<uint8_t>& data);
    void sendMessage(const std::vector<uint8_t>& data);

    tcp::socket socket_;
    std::vector<uint8_t> headerBuf_;
    std::vector<uint8_t> buffer_;
    std::unique_ptr<CoTProtocol> cot_;
    int step_;
};

class Server {
public:
    Server(boost::asio::io_context& io, uint16_t port);
private:
    void doAccept();
    tcp::acceptor acceptor_;
};
