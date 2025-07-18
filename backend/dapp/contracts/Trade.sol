// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Trade {
    struct Product {
        uint256 id;
        string name;
        uint256 price;
        address payable seller;
        address buyer;
        bool isSold;
    }

    uint256 public productCount;
    mapping(uint256 => Product) public products;

    event ProductListed(uint256 id, string name, uint256 price, address indexed seller);
    event ProductPurchased(uint256 id, address indexed buyer, address indexed seller, uint256 price);

    function listProduct(string memory name, uint256 priceInWei) public {
        require(priceInWei > 0, "Price must be > 0");

        products[productCount] = Product({
            id: productCount,
            name: name,
            price: priceInWei,
            seller: payable(msg.sender),
            buyer: address(0),
            isSold: false
        });

        emit ProductListed(productCount, name, priceInWei, msg.sender);
        productCount++;
    }

    function getProduct(uint256 id) public view returns (
        uint256, string memory, uint256, address, address, bool
    ) {
        Product memory p = products[id];
        return (p.id, p.name, p.price, p.seller, p.buyer, p.isSold);
    }

    function buyProduct(uint256 id, string memory note) public payable {
        Product storage p = products[id];

        require(p.id == id, "Product does not exist");
        require(!p.isSold, "Product already sold");
        require(msg.sender != p.seller, "Seller cannot buy their own product");
        require(msg.value >= p.price, "Insufficient payment");

        p.buyer = msg.sender;
        p.isSold = true;
        p.seller.transfer(msg.value);

        emit ProductPurchased(id, msg.sender, p.seller, p.price);
    }
}