// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PaymentReceiver {
    event PaymentReceived(
        address indexed from,
        address indexed to,
        uint amount,
        string note
    );

    function pay(string calldata note) external payable {
        require(msg.value > 0, "No ETH sent");

        emit PaymentReceived(msg.sender, address(this), msg.value, note);
    }
}


contract Trade {
    struct Product {
        uint id;
        address payable seller;
        string name;
        uint price;
        bool isSold;
    }

    uint public productCount;
    mapping(uint => Product) public products;

    event ProductListed(uint id, string name, uint price, address seller);
    event ProductPurchased(uint id, address buyer, uint price);

    function listProduct(string memory name, uint price) public {
        require(price > 0, "Price must be greater than 0");

        productCount++;
        products[productCount] = Product(
            productCount,
            payable(msg.sender),
            name,
            price,
            false
        );

        emit ProductListed(productCount, name, price, msg.sender);
    }

    function buyProduct(uint id, string calldata note) public payable {
        Product storage product = products[id];

        require(product.seller != address(0), "Product does not exist");
        require(!product.isSold, "Already sold");
        require(msg.value >= product.price, "Not enough ETH sent");

        product.seller.transfer(product.price);
        product.isSold = true;

        emit ProductPurchased(id, msg.sender, product.price);
        emit Done(msg.sender, address(this), msg.value, note); // ✅ Ghi lại lịch sử tại đây
    }


    function getProduct(uint id) public view returns (
        string memory name,
        uint price,
        address seller,
        bool isSold
    ) {
        Product memory p = products[id];
        return (p.name, p.price, p.seller, p.isSold);
    }
    event Done(address indexed from, address indexed to, uint amount, string note);
}

