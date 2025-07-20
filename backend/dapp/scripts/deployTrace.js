const hre = require("hardhat");

async function main() {
  const Trace = await hre.ethers.getContractFactory("Trace");
  const trace = await Trace.deploy();
  await trace.waitForDeployment();

  console.log("Trace deployed to:", await trace.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
