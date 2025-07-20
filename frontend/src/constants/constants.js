// frontend/src/constants/constants.js
import contractJson from "./Trade.json";
import { ethers } from "ethers";

// CONTRACT ADDRESS - auto-updated by setup script
export const TRADE_CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
export const TRADE_CONTRACT_ABI = contractJson.abi;
export const RPC_URL = "http://127.0.0.1:8545";
export const provider = new ethers.JsonRpcProvider(RPC_URL);

// Account setup - Test accounts for frontend
export const BUYER_PRIVATE_KEY = "0xde9be858da4a475276426320d5e9262ecfc3ba460bfac56360bfa6c4c28b4ee0";
export const BUYER_ADDRESS = "0xdD2FD4581271e230230F9337D5c0430Bf44C0"; // Account #18 - For frontend testing

export const SELLER_PRIVATE_KEY = "0xdf57089febbacf7ba0bc227dafbffa9fc08a93fdc68e1e42411a14efcf23656e";
export const SELLER_ADDRESS = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // Account #19 - Product seller

export const BACKEND_API = "http://localhost:8000/api/products";
