// const { ethers } = require("hardhat");

// async function main() {
//   const CropTrace = await ethers.getContractFactory("CropTrace");
//   const contract = await CropTrace.deploy(); 

//   console.log(" Contract deployed to:", contract.target); 
// }

// main().catch((error) => {
//   console.error(error);
//   process.exitCode = 1;
// });
const { ethers } = require("hardhat");

async function main() {
  const MarketTrade = await ethers.getContractFactory("MarketTrade");
  const contract = await MarketTrade.deploy(); 
  console.log(" MarketTrade deployed to:", contract.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
