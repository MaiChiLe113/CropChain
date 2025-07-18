// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Address.sol";

contract Trade is ReentrancyGuard {
    using Address for address payable;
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
    event Purchase(uint256 id, address indexed buyer, uint256 price, string note, uint256 timestamp);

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

    function buyProduct(uint256 id, string memory note) public payable nonReentrant {
        Product storage p = products[id];
        require(p.id == id, "Product does not exist");
        require(!p.isSold, "Product already sold");
        require(msg.sender != p.seller, "Seller cannot buy their own product");
        require(msg.value >= p.price, "Insufficient payment");

        p.buyer = msg.sender;
        p.isSold = true;

        // Transfer the exact amount to the seller and refund the excess
        p.seller.sendValue(p.price);
        if (msg.value > p.price) {
            payable(msg.sender).sendValue(msg.value - p.price);
        }

        emit ProductPurchased(id, msg.sender, p.seller, p.price);
        emit Purchase(id, msg.sender, p.price, note, block.timestamp);
    }
}