// frontend/src/constants/constants.js
// Auto-generated constants - DO NOT EDIT MANUALLY
// Generated: 2025-08-12T06:47:34.875Z
import contractJson from "./Trade.json";
import traceJson from "./Trace.json";
import { ethers } from "ethers";

// TRADE CONTRACT
export const TRADE_CONTRACT_ADDRESS = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";
export const TRADE_CONTRACT_ABI = contractJson.abi;

// TRACE CONTRACT
export const TRACE_CONTRACT_ADDRESS = "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9";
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
    tradeContract: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
    traceContract: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9",
    deployedAt: "2025-08-12T06:47:34.875Z",
    network: "localhost"
};
