// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract Trade {
    struct Product {
        uint id;
        string name;
        uint price; // in Wei
        address payable seller;
        bool isSold;
    }

    uint public productCount = 0;
    mapping(uint => Product) public products;

    event ProductListed(uint id, string name, uint price, address indexed seller);
    event ProductPurchased(uint id, address indexed buyer, address indexed seller, uint price);
    event PaymentDone(address indexed buyer, address indexed seller, uint amount, string note);

    /// @notice List a new product
    function listProduct(string memory name, uint priceInWei) public {
        require(priceInWei > 0, "Price must be greater than 0");

        productCount++;
        products[productCount] = Product({
            id: productCount,
            name: name,
            price: priceInWei,
            seller: payable(msg.sender),
            isSold: false
        });

        emit ProductListed(productCount, name, priceInWei, msg.sender);
    }
function buyProduct(uint id, string calldata note) public payable {
    Product storage product = products[id];

    require(product.id != 0, "Product does not exist");
    require(!product.isSold, "Product already sold");
    require(product.seller != address(0), "Product does not exist");
    require(msg.value >= product.price, "Insufficient payment");

    product.isSold = true;

    (bool success, ) = product.seller.call{value: product.price}("");
    require(success, "Transfer failed");

    emit ProductPurchased(id, msg.sender, product.seller, product.price);
    emit PaymentDone(msg.sender, product.seller, msg.value, note);
}

}
