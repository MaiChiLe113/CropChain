const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  const MarketTrade = await ethers.getContractFactory("MarketTrade");
  const contract = MarketTrade.attach("0x7E7aB457795855546c60a28beeE87ca742092473"); // Replace

  const tx = await contract.listProduct("Beetroot Juice", ethers.parseEther("0.2"));
  await tx.wait();

  console.log("✅ Product listed successfully");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
