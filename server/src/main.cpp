#include <iostream>
#include <boost/asio.hpp>
#include "server.h"

int main() {
    try {
        boost::asio::io_context io_context;
        Server server(io_context, 12345);
        std::cout << "Server listening on port 12345..." << std::endl;
        io_context.run();
    } catch (std::exception& e) {
        std::cerr << "Exception: " << e.what() << std::endl;
        return 1;
    }
    return 0;
}