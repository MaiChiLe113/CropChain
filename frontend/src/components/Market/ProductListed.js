// scripts/populate-products.js
const { ethers } = require("hardhat");

async function main() {
  console.log("🏪 Pre-populating products with seller account...");
  
  // Get the deployed contract
  const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  const Trade = await ethers.getContractFactory("Trade");
  
  // Get signers - use account #19 as seller
  const signers = await ethers.getSigners();
  const seller = signers[19]; // Account #19
  console.log("🏪 Using seller account:", seller.address);
  
  // Connect contract with seller
  const trade = await Trade.attach(contractAddress).connect(seller);
  
  // Pre-list some popular products
  const products = [
    { name: "Beetroot", price: "0.00214" }, // 5.35 * 0.0004
    { name: "Green salad", price: "0.001068" }, // 2.67 * 0.0004
    { name: "South African pear", price: "0.001248" }, // 3.12 * 0.0004
    { name: "Onion", price: "0.001548" }, // 3.87 * 0.0004
    { name: "Carrot", price: "0.0016984" }, // 4.246 * 0.0004
  ];
  
  console.log("📝 Listing products...");
  
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    console.log(`📦 Listing: ${product.name} for ${product.price} ETH`);
    
    const tx = await trade.listProduct(product.name, ethers.parseEther(product.price), {
      gasLimit: 300000
    });
    await tx.wait();
    console.log(`✅ Listed ${product.name}`);
  }
  
  // Verify listings
  const productCount = await trade.productCount();
  console.log(`🎉 Successfully listed ${productCount} products!`);
  
  // Show all products
  for (let i = 0; i < Number(productCount); i++) {
    const product = await trade.getProduct(i);
    console.log(`📦 Product ${i}: ${product[1]} - ${ethers.formatEther(product[2])} ETH (Seller: ${product[3]})`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });