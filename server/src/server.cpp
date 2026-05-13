#include "server.h"
#include "cot.h"
#include <iostream>

Session::Session(tcp::socket socket) : socket_(std::move(socket)), step_(0) {
    cot_ = std::make_unique<CoTProtocol>();
}

void Session::start() {
    cot_->init();
    auto setupMsg = cot_->createSetupMessage();
    sendMessage(setupMsg);
    doReadHeader();
}

void Session::doReadHeader() {
    auto self(shared_from_this());
    headerBuf_.resize(4);
    boost::asio::async_read(socket_,
        boost::asio::buffer(headerBuf_),
        [this, self](boost::system::error_code ec, std::size_t) {
            if (ec) {
                std::cerr << "Read header error: " << ec.message() << std::endl;
                return;
            }
            uint32_t len = (headerBuf_[0]<<24)|(headerBuf_[1]<<16)
                          |(headerBuf_[2]<<8)|headerBuf_[3];
            doReadBody(len);
        });
}

void Session::doReadBody(uint32_t len) {
    auto self(shared_from_this());
    buffer_.resize(len);
    boost::asio::async_read(socket_,
        boost::asio::buffer(buffer_),
        [this, self](boost::system::error_code ec, std::size_t) {
            if (ec) {
                std::cerr << "Read body error: " << ec.message() << std::endl;
                return;
            }
            processMessage(buffer_);
        });
}

void Session::processMessage(const std::vector<uint8_t>& data) {
    if (step_ == 0) {
        auto result = cot_->processClientResponse(data);
        sendMessage(result);
        std::cout << "Server multiplicative share x: "
                  << cot_->getMultShareHex() << std::endl;
        std::cout << "Server additive share beta:    "
                  << cot_->getAdditiveShareHex() << std::endl;
    }
    step_++;
}

void Session::sendMessage(const std::vector<uint8_t>& data) {
    uint32_t len = (uint32_t)data.size();
    std::vector<uint8_t> msg(4 + len);
    msg[0]=(len>>24)&0xFF; msg[1]=(len>>16)&0xFF;
    msg[2]=(len>>8)&0xFF;  msg[3]=len&0xFF;
    std::copy(data.begin(), data.end(), msg.begin()+4);
    boost::asio::write(socket_, boost::asio::buffer(msg));
}

Server::Server(boost::asio::io_context& io, uint16_t port)
    : acceptor_(io, tcp::endpoint(tcp::v4(), port)) {
    doAccept();
}

void Server::doAccept() {
    acceptor_.async_accept([this](boost::system::error_code ec, tcp::socket socket) {
        if (!ec)
            std::make_shared<Session>(std::move(socket))->start();
        doAccept();
    });
}
