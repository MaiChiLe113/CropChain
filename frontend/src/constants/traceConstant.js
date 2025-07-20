// Auto-generated trace constants - DO NOT EDIT MANUALLY
export const TRACE_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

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
