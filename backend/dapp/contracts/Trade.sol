// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// Import OpenZeppelin's reentrancy protection utility
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
// Import OpenZeppelin's Address utility for safe ETH transfers
import "@openzeppelin/contracts/utils/Address.sol";

/**
 * @title Trade
 * @notice A decentralized marketplace contract for listing and purchasing products
 * @dev Inherits from ReentrancyGuard to prevent reentrancy attacks during ETH transfers
 */
contract Trade is ReentrancyGuard {
    // Use OpenZeppelin's Address library for safe ETH transfers to payable addresses
    using Address for address payable;
    
    /**
     * @dev Product structure representing an item in the marketplace
     * @param id Unique identifier for the product
     * @param name Description or name of the product
     * @param price Price of the product in wei (smallest ETH unit)
     * @param seller Address of the product seller (payable to receive ETH)
     * @param buyer Address of the buyer (zero address if not sold)
     * @param isSold Boolean flag indicating if the product has been purchased
     */
    struct Product {
        uint256 id;
        string name;
        uint256 price;
        address payable seller;
        address buyer;
        bool isSold;
    }

    // Counter to track total number of products listed (also serves as next product ID)
    uint256 public productCount;
    
    // Mapping from product ID to Product struct - stores all listed products
    mapping(uint256 => Product) public products;

    /**
     * @dev Emitted when a new product is listed for sale
     * @param id The unique product identifier
     * @param name The product name/description
     * @param price The product price in wei
     * @param seller The seller's address (indexed for efficient filtering)
     */
    event ProductListed(uint256 id, string name, uint256 price, address indexed seller);
    
    /**
     * @dev Emitted when a product is successfully purchased
     * @param id The product identifier
     * @param buyer The buyer's address (indexed for efficient filtering)
     * @param seller The seller's address (indexed for efficient filtering)
     * @param price The final sale price in wei
     */
    event ProductPurchased(uint256 id, address indexed buyer, address indexed seller, uint256 price);
    
    /**
     * @dev Emitted for detailed purchase tracking with additional metadata
     * @param id The product identifier
     * @param buyer The buyer's address (indexed for efficient filtering)
     * @param price The purchase price in wei
     * @param note Optional note/message from the buyer
     * @param timestamp Block timestamp when the purchase occurred
     */
    event Purchase(uint256 id, address indexed buyer, uint256 price, string note, uint256 timestamp);

    /**
     * @notice Lists a new product for sale in the marketplace
     * @dev Creates a new Product struct and assigns it a unique ID
     * @param name The name or description of the product being sold
     * @param priceInWei The price of the product in wei (must be > 0)
     * 
     * Requirements:
     * - Price must be greater than 0
     * 
     * Emits a {ProductListed} event.
     */
    function listProduct(string memory name, uint256 priceInWei) public {
        // Validate that the price is not zero to prevent free listings
        require(priceInWei > 0, "Price must be > 0");

        // Create and store the new product with current productCount as ID
        products[productCount] = Product({
            id: productCount,           // Use current counter as unique ID
            name: name,                 // Store product name/description
            price: priceInWei,         // Store price in wei
            seller: payable(msg.sender), // Set caller as seller (payable for ETH receipt)
            buyer: address(0),          // Initialize buyer as zero address (unsold)
            isSold: false              // Initialize as not sold
        });

        // Emit event for off-chain monitoring and indexing
        emit ProductListed(productCount, name, priceInWei, msg.sender);
        
        // Increment counter for next product ID
        productCount++;
    }

    /**
     * @notice Retrieves complete information about a specific product
     * @dev Returns all product fields as a tuple
     * @param id The unique identifier of the product to retrieve
     * @return id The product ID
     * @return name The product name/description
     * @return price The product price in wei
     * @return seller The seller's address
     * @return buyer The buyer's address (zero address if unsold)
     * @return isSold Boolean indicating if the product has been sold
     */
    function getProduct(uint256 id) public view returns (
        uint256, string memory, uint256, address, address, bool
    ) {
        // Load product from storage into memory for gas efficiency
        Product memory p = products[id];
        
        // Return all product fields as a tuple
        return (p.id, p.name, p.price, p.seller, p.buyer, p.isSold);
    }

    /**
     * @notice Purchases a listed product by sending the required ETH amount
     * @dev Handles payment processing, state updates, and refunds excess payment
     * @param id The unique identifier of the product to purchase
     * @param note Optional message/note from the buyer (stored in event)
     * 
     * Requirements:
     * - Product must not already be sold
     * - Buyer cannot be the seller (prevents self-purchase)
     * - Sent ETH must be >= product price
     * - Function is protected against reentrancy attacks
     * 
     * Emits {ProductPurchased} and {Purchase} events.
     */
    function buyProduct(uint256 id, string memory note) public payable nonReentrant {
        // Get reference to product in storage (allows modifications)
        Product storage p = products[id];
        
        // Validate that the product hasn't already been sold
        require(!p.isSold, "Product already sold");
        
        // Prevent sellers from purchasing their own products
        require(msg.sender != p.seller, "Seller cannot buy their own product");
        
        // Ensure buyer sent enough ETH to cover the product price
        require(msg.value >= p.price, "Insufficient payment");

        // Update product state to reflect the purchase
        p.buyer = msg.sender;  // Record the buyer's address
        p.isSold = true;       // Mark product as sold

        // Transfer the exact product price to the seller using OpenZeppelin's safe transfer
        p.seller.sendValue(p.price);
        
        // If buyer sent more than required, refund the excess amount
        if (msg.value > p.price) {
            payable(msg.sender).sendValue(msg.value - p.price);
        }

        // Emit events for transaction tracking and off-chain monitoring
        emit ProductPurchased(id, msg.sender, p.seller, p.price);
        emit Purchase(id, msg.sender, p.price, note, block.timestamp);
    }
}