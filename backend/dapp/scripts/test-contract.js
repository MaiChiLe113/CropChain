// scripts/test-contract.js
const { ethers } = require("hardhat");

async function main() {
  console.log(" Testing contract interaction...");
  
  // Get the deployed contract
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const Trade = await ethers.getContractFactory("Trade");
  const trade = await Trade.attach(contractAddress);
  
  try {
    // Test basic contract calls
    console.log(" Testing productCount...");
    const productCount = await trade.productCount();
    console.log(" Product count:", productCount.toString());
    
    // Test listing a product
    console.log(" Testing listProduct...");
    const [signer] = await ethers.getSigners();
    console.log(" Using signer:", signer.address);
    
    const listTx = await trade.listProduct("Test Beetroot", ethers.parseEther("0.002"));
    await listTx.wait();
    console.log(" Product listed successfully!");
    
    // Check new product count
    const newCount = await trade.productCount();
    console.log("New product count:", newCount.toString());
    
    // Get the product we just listed
    const productId = Number(newCount) - 1;
    const product = await trade.getProduct(productId);
    console.log(" Listed product:", {
      id: product[0].toString(),
      name: product[1],
      price: ethers.formatEther(product[2]),
      seller: product[3],
      buyer: product[4],
      isSold: product[5]
    });
    
    console.log(" Contract is working perfectly!");
    
  } catch (error) {
    console.error(" Contract test failed:", error);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });