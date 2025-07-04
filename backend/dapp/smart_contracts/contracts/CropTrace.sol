// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CropTrace {
    struct Product {
        string name;
        string location;
        uint256 timestamp;
    }

    mapping(uint => Product) public products;
    uint public productCount;

    function addProduct(string memory name, string memory location) public {
        productCount++;
        products[productCount] = Product(name, location, block.timestamp);
    }

    function getProduct(uint id) public view returns (string memory, string memory, uint256) {
        Product memory p = products[id];
        return (p.name, p.location, p.timestamp);
    }
}
