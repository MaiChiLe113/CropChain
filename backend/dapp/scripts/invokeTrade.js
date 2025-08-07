const { ethers } = require("ethers");
const axios = require("axios");
const fs = require("fs");
const path = require("path");

// ============= CONFIGURATION =============
const TRADE_CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
const TRACE_CONTRACT_ADDRESS = ""; 
const RPC_URL = "http://127.0.0.1:8545";
const BACKEND_API = "http://localhost:8000/api/products";

// Fixed Hardhat accounts
const SELLER_PRIVATE_KEY = "0xdf57089febbacf7ba0bc227dafbffa9fc08a93fdc68e1e42411a14efcf23656e";
const SELLER_ADDRESS = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // Account #19
const FRONTEND_BUYER_ADDRESS = "0xdD2FD4581271e230230F9337D5c0430Bf44C0"; // Account #18

// Contract ABI
const TRADE_CONTRACT_ABI = [
  "function productCount() view returns (uint256)",
  "function getProduct(uint256) view returns (uint256, string, uint256, address, address, bool)",
  "function listProduct(string memory name, uint256 priceInWei) public",
  "function buyProduct(uint256 id, string memory note) public payable",
  "event ProductListed(uint256 id, string name, uint256 price, address indexed seller)"
];

// ============= PROVIDER SETUP (ENS-free) =============
const provider = new ethers.JsonRpcProvider(RPC_URL, {
  chainId: 31337,
  name: "localhost"
}, {
  ensAddress: null
});

// Create wallet with exact address
const seller = new ethers.Wallet(SELLER_PRIVATE_KEY, provider);

// ============= AUTO UPDATE FRONTEND CONSTANTS =============
function updateFrontendConstants() {
  try {
    console.log("UPDATING FRONTEND CONSTANTS...");
    
    const constantsPath = path.join(__dirname, "../../../frontend/src/constants/constants.js");
    
    const constantsContent = `// frontend/src/constants/constants.js
import contractJson from "./Trade.json";
import traceJson from "./Trace.json";
import { ethers } from "ethers";

// CONTRACT ADDRESS - auto-updated by setup script
export const TRADE_CONTRACT_ADDRESS = "${TRADE_CONTRACT_ADDRESS}";
export const TRADE_CONTRACT_ABI = contractJson.abi;
export const RPC_URL = "http://127.0.0.1:8545";
export const provider = new ethers.JsonRpcProvider(RPC_URL);

// Account setup - Test accounts for frontend
export const BUYER_PRIVATE_KEY = "0xde9be858da4a475276426320d5e9262ecfc3ba460bfac56360bfa6c4c28b4ee0";
export const BUYER_ADDRESS = "${FRONTEND_BUYER_ADDRESS}"; // Account #18 - For frontend testing

export const SELLER_PRIVATE_KEY = "${SELLER_PRIVATE_KEY}";
export const SELLER_ADDRESS = "${SELLER_ADDRESS}"; // Account #19 - Product seller

export const BACKEND_API = "http://localhost:8000/api/products";

export const TRACE_CONTRACT_ADDRESS = "${TRACE_CONTRACT_ADDRESS}"; 
export const TRACE_CONTRACT_ABI = traceJson.abi;
`;
    const constantsDir = path.dirname(constantsPath);
    if (!fs.existsSync(constantsDir)) {
      fs.mkdirSync(constantsDir, { recursive: true });
    }

    fs.writeFileSync(constantsPath, constantsContent);
    console.log("✅ Frontend constants updated successfully!");
    console.log(`Updated file: ${constantsPath}`);
    
    return true;
  } catch (error) {
    console.error("❌ Failed to update frontend constants:", error.message);
    return false;
  }
}

// ============= BLOCKCHAIN SETUP =============
const sellerContract = new ethers.Contract(TRADE_CONTRACT_ADDRESS, TRADE_CONTRACT_ABI, seller);
const readOnlyContract = new ethers.Contract(TRADE_CONTRACT_ADDRESS, TRADE_CONTRACT_ABI, provider);

async function printSeparator(title) {
  console.log("\n" + "=".repeat(60));
  console.log(`${title}`);
  console.log("=".repeat(60));
}

async function printBalances() {
  try {
    const sellerBalance = await provider.getBalance(SELLER_ADDRESS);
    const buyerBalance = await provider.getBalance(FRONTEND_BUYER_ADDRESS);
    const contractBalance = await provider.getBalance(TRADE_CONTRACT_ADDRESS);
    
    console.log(`ACCOUNT BALANCES:`);
    console.log(`Seller  (${SELLER_ADDRESS}): ${ethers.formatEther(sellerBalance)} ETH`);
    console.log(`Frontend Buyer (${FRONTEND_BUYER_ADDRESS}): ${ethers.formatEther(buyerBalance)} ETH`);
    console.log(`Contract (${TRADE_CONTRACT_ADDRESS}): ${ethers.formatEther(contractBalance)} ETH`);
  } catch (error) {
    console.error("Balance check failed:", error.message);
  }
}

async function checkContractStatus() {
  try {
    console.log("CHECKING CONTRACT STATUS:");
    
    const code = await provider.getCode(TRADE_CONTRACT_ADDRESS);
    if (code === "0x") {
      throw new Error("Contract not deployed at the specified address!");
    }
    console.log("   ✅ Contract exists and is ready");
    
    const productCount = await readOnlyContract.productCount();
    console.log(`Current products on blockchain: ${productCount.toString()}`);

    if (Number(productCount) > 0) {
      console.log("Available products for purchase:");
      for (let i = 0; i < Number(productCount); i++) {
        try {
          const product = await readOnlyContract.getProduct(i);
          const status = product[5] ? "❌ SOLD" : "✅ AVAILABLE";
          console.log(`      ${i}: "${product[1]}" - ${ethers.formatEther(product[2])} ETH - ${status}`);
          
          if (!product[5]) { // If not sold
            const sellerAddr = product[3].toLowerCase();
            const frontendBuyerAddr = FRONTEND_BUYER_ADDRESS.toLowerCase();
            
            if (sellerAddr === frontendBuyerAddr) {
              console.log(`WARNING: Frontend buyer is also the seller - cannot purchase!`);
            } else {
              console.log(`Frontend buyer can purchase this product`);
            }
          }
        } catch (e) {
          console.log(`${i}: Error reading product - ${e.message}`);
        }
      }
    }
    
    return Number(productCount);
  } catch (error) {
    console.error("❌ Contract check failed:", error.message);
    throw error;
  }
}

async function fetchProductsFromAPI() {
  try {
    console.log("FETCHING PRODUCTS FROM API:");
    console.log(`API URL: ${BACKEND_API}`);
    
    const response = await axios.get(BACKEND_API);
    const products = response.data;
    
    if (!products || products.length === 0) {
      throw new Error("No products found in API");
    }
    
    console.log(`   ✅ Found ${products.length} products in API`);
    return products;
  } catch (error) {
    console.error("❌ API fetch failed:", error.message);
    throw error;
  }
}

async function listProductsOnBlockchain(products) {
  try {
    console.log("LISTING PRODUCTS ON BLOCKCHAIN:");
    console.log(`Listing as seller: ${SELLER_ADDRESS}`);
    
    const usdToEthRate = 0.0004; // 1 USD = 0.0004 ETH
    const listedProducts = [];
    
    // List first 3 products 
    const productsToList = products.slice(0, 3);
    
    for (let i = 0; i < productsToList.length; i++) {
      const product = productsToList[i];
      const ethPrice = (product.price * usdToEthRate).toFixed(6);
      const priceInWei = ethers.parseEther(ethPrice);
      console.log(`\nListing Product ${i + 1}: "${product.name}"`);
      console.log(`Converting $${product.price} USD → ${ethPrice} ETH`);
      
      try {
        const tx = await sellerContract.listProduct(product.name, priceInWei, {
          gasLimit: 300000
        });
        
        console.log(`Transaction sent: ${tx.hash}`);
        const receipt = await tx.wait();
        console.log(`Listed successfully! Block: ${receipt.blockNumber}`);
        
        listedProducts.push({
          ...product,
          ethPrice,
          priceInWei,
          txHash: tx.hash,
          blockNumber: receipt.blockNumber
        });
        
        // Small delay between listings
        await new Promise(resolve => setTimeout(resolve, 1000));
        
      } catch (error) {
        console.error(`Failed to list "${product.name}":`, error.message);
      }
    }
    
    console.log(`\nSuccessfully listed ${listedProducts.length} products!`);
    return listedProducts;
  } catch (error) {
    console.error("Product listing failed:", error.message);
    throw error;
  }
}

async function cleanupOldProducts() {
  try {
    console.log("CHECKING FOR SOLD PRODUCTS:");
    
    const productCount = await readOnlyContract.productCount();
    let soldCount = 0;
    
    for (let i = 0; i < Number(productCount); i++) {
      try {
        const product = await readOnlyContract.getProduct(i);
        if (product[5]) { // isSold
          soldCount++;
        }
      } catch (e) {
        // Skip errors
      }
    }
    
    if (soldCount > 0) {
      console.log(`Found ${soldCount} sold products out of ${productCount} total`);
      console.log(` Note: Sold products remain on blockchain but are not purchasable`);
    } else {
      console.log(`No sold products found - all ${productCount} products are available`);
    }
    
  } catch (error) {
    console.warn(" Cleanup check failed:", error.message);
  }
}

// ============= MAIN SETUP WORKFLOW =============
async function runSetupWorkflow() {
  try {
    await printSeparator("BLOCKCHAIN SETUP FOR FRONTEND TESTING");
    
    // Step 0: Update frontend constants
    console.log(" STEP 0: UPDATE FRONTEND CONSTANTS");
    const constantsUpdated = updateFrontendConstants();
    if (!constantsUpdated) {
      console.warn("Constants update failed, but continuing...");
    }
    
    console.log("\nCONFIGURATION:");
    console.log(`Contract: ${TRADE_CONTRACT_ADDRESS}`);
    console.log(`Product Seller: ${SELLER_ADDRESS}`);
    console.log(`Frontend Buyer: ${FRONTEND_BUYER_ADDRESS}`);
    console.log(`API: ${BACKEND_API}`);
    
    // Step 1: Check initial state
    await printSeparator("STEP 1: INITIAL STATE CHECK");
    await printBalances();
    await cleanupOldProducts();
    const initialProductCount = await checkContractStatus();
    
    // Step 2: Fetch products from API
    await printSeparator("STEP 2: FETCH PRODUCTS FROM API");
    const products = await fetchProductsFromAPI();
    
    // Step 3: List products on blockchain (seller only)
    await printSeparator("STEP 3: LIST PRODUCTS ON BLOCKCHAIN");
    const listedProducts = await listProductsOnBlockchain(products);
    
    // Step 4: Final state check
    await printSeparator("STEP 4: FINAL SETUP STATE");
    await printBalances();
    await checkContractStatus();
    
    // Setup complete summary
    await printSeparator("SETUP COMPLETED SUCCESSFULLY");
    console.log("SETUP SUMMARY:");
    console.log(`   Products listed: ${listedProducts.length}`);
    console.log(`   Seller account: ${SELLER_ADDRESS}`);
    console.log(`   Ready for frontend buyer: ${FRONTEND_BUYER_ADDRESS}`);
    console.log(`Contract: ${TRADE_CONTRACT_ADDRESS}`);
    
    console.log("\nLISTED PRODUCTS:");
    listedProducts.forEach((product, index) => {
      console.log(`   ${index + 1}. "${product.name}" - $${product.price} USD (${product.ethPrice} ETH)`);
    });
    
    console.log("\nSetup completed successfully!");
    console.log("Frontend is ready!");
  } catch (error) {
    await printSeparator(" SETUP FAILED");
    console.error(" Error:", error.message);
    
    // Don't log the full stack trace for ENS errors, just the main message
    if (!error.message.includes("ENS")) {
      console.error("Full error:", error);
    }
    process.exit(1);
  }
}

// ============= EXECUTION =============
if (require.main === module) {
  console.log(" Starting Blockchain Setup for Frontend Testing...");
  console.log(" Timestamp:", new Date().toISOString());
  console.log(" Note: This script only PREPARES the blockchain - users buy through frontend");
  console.log("🔧 Fixed version: No ENS resolution issues");
  
  runSetupWorkflow()
    .then(() => {
      console.log("\n Setup script completed!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("\n Setup script failed:", error.message);
      process.exit(1);
    });
}

module.exports = { runSetupWorkflow };