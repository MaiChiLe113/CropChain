// scripts/deployAll.js
const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function deployAllContracts() {
    console.log("🚀 Starting deployment of all contracts...");
    
    // Get the deployer account
    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying contracts with account:", deployer.address);
    
    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");
    
    console.log("\n" + "=".repeat(50));
    
    // Deploy Trade contract
    console.log("📦 Deploying Trade contract...");
    const Trade = await hre.ethers.getContractFactory("Trade");
    const trade = await Trade.deploy();
    await trade.waitForDeployment();
    const tradeAddress = await trade.getAddress();
    console.log("✅ Trade contract deployed to:", tradeAddress);
    
    // Deploy Trace contract
    console.log("📦 Deploying Trace contract...");
    const Trace = await hre.ethers.getContractFactory("Trace");
    const trace = await Trace.deploy();
    await trace.waitForDeployment();
    const traceAddress = await trace.getAddress();
    console.log("✅ Trace contract deployed to:", traceAddress);
    
    console.log("\n" + "=".repeat(50));
    console.log("📋 DEPLOYMENT SUMMARY:");
    console.log("Trade Contract:", tradeAddress);
    console.log("Trace Contract:", traceAddress);
    console.log("Deployer:", deployer.address);
    
    // Update frontend constants with both contracts
    console.log("\n🔧 Updating unified frontend constants...");
    updateUnifiedConstants(tradeAddress, traceAddress);
    
    // Save deployment info
    saveDeploymentInfo(tradeAddress, traceAddress, deployer.address);
    
    console.log("\n🎉 All contracts deployed successfully!");
    
    return {
        trade: { address: tradeAddress, contract: trade },
        trace: { address: traceAddress, contract: trace }
    };
}

function updateUnifiedConstants(tradeAddress, traceAddress) {
    try {
        const constantsPath = path.join(__dirname, "../../../frontend/src/constants/constants.js");
        
        const constantsContent = `// frontend/src/constants/constants.js
// Auto-generated constants - DO NOT EDIT MANUALLY
// Generated: ${new Date().toISOString()}
import contractJson from "./Trade.json";
import traceJson from "./Trace.json";
import { ethers } from "ethers";

// TRADE CONTRACT
export const TRADE_CONTRACT_ADDRESS = "${tradeAddress}";
export const TRADE_CONTRACT_ABI = contractJson.abi;

// TRACE CONTRACT
export const TRACE_CONTRACT_ADDRESS = "${traceAddress}";
export const TRACE_CONTRACT_ABI = traceJson.abi;

// NETWORK CONFIGURATION
export const RPC_URL = "http://127.0.0.1:8545";
export const provider = new ethers.JsonRpcProvider(RPC_URL);

// TEST ACCOUNTS - Hardhat development accounts
export const BUYER_PRIVATE_KEY = "0xde9be858da4a475276426320d5e9262ecfc3ba460bfac56360bfa6c4c28b4ee0";
export const BUYER_ADDRESS = "0xdD2FD4581271e230230F9337D5c0430Bf44C0"; // Account #18 - For frontend testing

export const SELLER_PRIVATE_KEY = "0xdf57089febbacf7ba0bc227dafbffa9fc08a93fdc68e1e42411a14efcf23656e";
export const SELLER_ADDRESS = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // Account #19 - Product seller

// BACKEND API
export const BACKEND_API = "http://localhost:8000/api/products";

// CONTRACT DEPLOYMENT INFO
export const DEPLOYMENT_INFO = {
    tradeContract: "${tradeAddress}",
    traceContract: "${traceAddress}",
    deployedAt: "${new Date().toISOString()}",
    network: "${hre.network.name}"
};
`;
        
        const constantsDir = path.dirname(constantsPath);
        if (!fs.existsSync(constantsDir)) {
            fs.mkdirSync(constantsDir, { recursive: true });
        }
        
        fs.writeFileSync(constantsPath, constantsContent);
        console.log("✅ Unified constants updated:", constantsPath);
        console.log(`   Trade: ${tradeAddress}`);
        console.log(`   Trace: ${traceAddress}`);
    } catch (error) {
        console.error("❌ Failed to update constants:", error.message);
    }
}

function saveDeploymentInfo(tradeAddress, traceAddress, deployerAddress) {
    try {
        const deploymentInfo = {
            timestamp: new Date().toISOString(),
            network: hre.network.name,
            deployer: deployerAddress,
            contracts: {
                Trade: {
                    address: tradeAddress,
                    name: "Trade"
                },
                Trace: {
                    address: traceAddress,
                    name: "Trace"
                }
            }
        };
        
        const deploymentPath = path.join(__dirname, "../deployments.json");
        fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
        console.log("✅ Deployment info saved:", deploymentPath);
    } catch (error) {
        console.error("❌ Failed to save deployment info:", error.message);
    }
}

// Export the function
module.exports = { deployAllContracts };

// Run deployment if this script is executed directly
if (require.main === module) {
    deployAllContracts()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error("❌ Deployment failed:", error);
            process.exit(1);
        });
}