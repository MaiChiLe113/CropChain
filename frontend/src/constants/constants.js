import contractJson from "./Trade.json";
import { ethers } from "ethers";

export const TRADE_CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
export const TRADE_CONTRACT_ABI = contractJson.abi;
export const RPC_URL = "http://127.0.0.1:8545";
export const provider = new ethers.JsonRpcProvider(RPC_URL);
export const SELLER_KEY = "0xdf57089febbacf7ba0bc227dafbffa9fc08a93fdc68e1e42411a14efcf23656e";
export const BUYER_KEY = "0xde9be858da4a475276426320d5e9262ecfc3ba460bfac56360bfa6c4c28b4ee0";

export const BACKEND_API = "http://localhost:8000/api/products";
