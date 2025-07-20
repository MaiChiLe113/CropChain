import { ethers } from "hardhat";
import {
  TRACE_ABI,
  TRACE_ADDRESS,
} from "../../../frontend/src/constants/traceConstant.js";

async function main() {
  const [account] = await ethers.getSigners();

  const traceContract = new ethers.Contract(TRACE_ADDRESS, TRACE_ABI, account);

  const productId = 2;
  const location = "Da Lat, Vietnam";
  const status = "Harvested";
  const time = Math.floor(new Date("2025-07-19 08:00:00").getTime() / 1000);

  const tx = await traceContract.addTraceInfo(
    productId,
    location,
    status,
    time
  );
  await tx.wait();
  console.log("Updated trace info for product", productId);

  const count = await traceContract.getTraceCount(productId);
  console.log("Product", productId, "has", Number(count), "trace steps");

  const lastIndex = count - 1n;
  const step = await traceContract.getTraceStep(productId, lastIndex);

  console.log("Trace Information:");
  console.log("- Location:", step[0]);
  console.log("- Status:", step[1]);
  console.log("- Time (timestamp):", step[2].toString());
}

main().catch(console.error);
