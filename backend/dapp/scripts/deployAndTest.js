// scripts/deployAll.js
const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function deployAllContracts() {
    console.log(" Starting deployment of all contracts...");
    
    // Get the deployer account
    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying contracts with account:", deployer.address);
    
    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");
    
    console.log("\n" + "=".repeat(50));
    
    // Deploy Trade contract
    console.log("Deploying Trade contract...");
    const Trade = await hre.ethers.getContractFactory("Trade");
    const trade = await Trade.deploy();
    await trade.waitForDeployment();
    const tradeAddress = await trade.getAddress();
    console.log("Trade contract deployed to:", tradeAddress);
    
    // Deploy Trace contract
    console.log("\ Deploying Trace contract...");
    const Trace = await hre.ethers.getContractFactory("Trace");
    const trace = await Trace.deploy();
    await trace.waitForDeployment();
    const traceAddress = await trace.getAddress();
    console.log("Trace contract deployed to:", traceAddress);
    
    console.log("\n" + "=".repeat(50));
    console.log("DEPLOYMENT SUMMARY:");
    console.log("Trade Contract:", tradeAddress);
    console.log("Trace Contract:", traceAddress);
    console.log("Deployer:", deployer.address);
    
    // Update frontend constants
    console.log("\n🔧 Updating frontend constants...");
    updateTradeConstants(tradeAddress);
    updateTraceConstants(traceAddress);
    
    // Save deployment info
    saveDeploymentInfo(tradeAddress, traceAddress, deployer.address);
    
    console.log("\nAll contracts deployed successfully!");
    
    return {
        trade: { address: tradeAddress, contract: trade },
        trace: { address: traceAddress, contract: trace }
    };
}

function updateTradeConstants(tradeAddress) {
    try {
        const constantsPath = path.join(__dirname, "../../../frontend/src/constants/constants.js");
        
        const constantsContent = `// Auto-generated constants - DO NOT EDIT MANUALLY
import contractJson from "./Trade.json";
import { ethers } from "ethers";

// CONTRACT ADDRESS - auto-updated by deployment script
export const TRADE_CONTRACT_ADDRESS = "${tradeAddress}";
export const TRADE_CONTRACT_ABI = contractJson.abi;
export const RPC_URL = "http://127.0.0.1:8545";
export const provider = new ethers.JsonRpcProvider(RPC_URL);

// Account setup - Test accounts for frontend
export const BUYER_PRIVATE_KEY = "0xde9be858da4a475276426320d5e9262ecfc3ba460bfac56360bfa6c4c28b4ee0";
export const BUYER_ADDRESS = "0xdD2FD4581271e230230F9337D5c0430Bf44C0"; // Account #18

export const SELLER_PRIVATE_KEY = "0xdf57089febbacf7ba0bc227dafbffa9fc08a93fdc68e1e42411a14efcf23656e";
export const SELLER_ADDRESS = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // Account #19

export const BACKEND_API = "http://localhost:8000/api/products";
`;
        
        const constantsDir = path.dirname(constantsPath);
        if (!fs.existsSync(constantsDir)) {
            fs.mkdirSync(constantsDir, { recursive: true });
        }
        
        fs.writeFileSync(constantsPath, constantsContent);
        console.log("✅ Trade constants updated:", constantsPath);
    } catch (error) {
        console.error("❌ Failed to update trade constants:", error.message);
    }
}

function updateTraceConstants(traceAddress) {
    try {
        const constantsPath = path.join(__dirname, "../../../frontend/src/constants/traceConstant.js");
        
        const constantsContent = `// Auto-generated trace constants - DO NOT EDIT MANUALLY
export const TRACE_ADDRESS = "${traceAddress}";

// Trace contract ABI
export const TRACE_ABI = [
    "function addTraceInfo(uint256 productId, string memory location, string memory status, uint256 time) public",
    "function getTraceCount(uint256 productId) public view returns (uint256)",
    "function getTraceStep(uint256 productId, uint256 stepIndex) public view returns (string memory location, string memory status, uint256 time)",
    "function getAllTraceSteps(uint256 productId) public view returns (tuple(string location, string status, uint256 time)[])",
    "event TraceAdded(uint256 indexed productId, string location, string status, uint256 time)"
];

// Provider setup
import { ethers } from "ethers";
export const RPC_URL = "http://127.0.0.1:8545";
export const provider = new ethers.JsonRpcProvider(RPC_URL);
`;
        
        const constantsDir = path.dirname(constantsPath);
        if (!fs.existsSync(constantsDir)) {
            fs.mkdirSync(constantsDir, { recursive: true });
        }
        
        fs.writeFileSync(constantsPath, constantsContent);
        console.log("✅ Trace constants updated:", constantsPath);
    } catch (error) {
        console.error("❌ Failed to update trace constants:", error.message);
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