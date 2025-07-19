// scripts/check-products.js
const { ethers } = require("hardhat");

async function main() {
  console.log(" Checking what products were actually listed...");
  
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  
  try {
    // Get provider and contract
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const Trade = await ethers.getContractFactory("Trade");
    const trade = await Trade.attach(contractAddress);
    
    // Check contract exists
    const code = await provider.getCode(contractAddress);
    console.log(" Contract exists:", code !== "0x");
    
    if (code === "0x") {
      console.log(" Contract not found!");
      return;
    }
    
    // Try different approaches to get product count
    console.log(" Testing productCount with different methods...");
    
    try {
      // Method 1: Direct call
      const count1 = await trade.productCount();
      console.log(" Method 1 - Direct call:", count1.toString());
    } catch (e) {
      console.log(" Method 1 failed:", e.message);
    }
    
    try {
      // Method 2: Call with explicit parameters
      const count2 = await trade.productCount.staticCall();
      console.log("Method 2 - Static call:", count2.toString());
    } catch (e) {
      console.log(" Method 2 failed:", e.message);
    }
    
    try {
      // Method 3: Raw call
      const data = trade.interface.encodeFunctionData("productCount", []);
      const result = await provider.call({
        to: contractAddress,
        data: data
      });
      console.log(" Raw call result:", result);
      
      if (result && result !== "0x") {
        const decoded = trade.interface.decodeFunctionResult("productCount", result);
        console.log(" Method 3 - Raw call decoded:", decoded[0].toString());
      }
    } catch (e) {
      console.log(" Method 3 failed:", e.message);
    }
    
    // Try to get individual products
    console.log(" Testing individual product access...");
    for (let i = 0; i < 5; i++) {
      try {
        const product = await trade.getProduct(i);
        console.log(` Product ${i}:`, {
          id: product[0].toString(),
          name: product[1],
          price: ethers.formatEther(product[2]),
          seller: product[3]
        });
      } catch (e) {
        console.log(` Product ${i} failed:`, e.message);
        break;
      }
    }
    
  } catch (error) {
    console.error(" Script failed:", error);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });