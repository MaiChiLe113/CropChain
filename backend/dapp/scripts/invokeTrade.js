const { ethers } = require("ethers");
const contractJson = require("../artifacts/contracts/Trade.sol/Trade.json");

// Replace with your Hardhat/Ganache RPC endpoint
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// Replace with 2 test private keys
const sellerKey = "0xdf57089febbacf7ba0bc227dafbffa9fc08a93fdc68e1e42411a14efcf23656e";
const buyerKey = "0xde9be858da4a475276426320d5e9262ecfc3ba460bfac56360bfa6c4c28b4ee0";

const seller = new ethers.Wallet(sellerKey, provider);
const buyer = new ethers.Wallet(buyerKey, provider);

// Replace with deployed Trade address
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// Contracts connected to seller & buyer
const sellerContract = new ethers.Contract(contractAddress, contractJson.abi, seller);
const buyerContract = new ethers.Contract(contractAddress, contractJson.abi, buyer);

async function printBalances() {
  const sellerBalance = await provider.getBalance(seller.address);
  const buyerBalance = await provider.getBalance(buyer.address);
  console.log(` Seller Balance: ${ethers.formatEther(sellerBalance)} ETH`);
  console.log(` Buyer  Balance: ${ethers.formatEther(buyerBalance)} ETH`);
}

async function main() {
  console.log(" Seller:", seller.address);
  console.log(" Buyer:", buyer.address);

  console.log(" Balances before purchase:");
  await printBalances();


  // Step 1: Seller lists product
  const tx1 = await sellerContract.listProduct("Beetroot Juice", ethers.parseEther("1.2"));
  await tx1.wait();
  console.log(" Seller listed product");

  // Step 2: Get product count and product
  const count = await buyerContract.productCount();
  const productId = Number(count) - 1;
  const product = await buyerContract.getProduct(productId);
  console.log("🛒 Product details:", product);

  // Step 3: Buyer buys the product
  const tx2 = await buyerContract.buyProduct(productId, "Buying beetroot juice", {
    value: ethers.parseEther("1.2"),
  });
  await tx2.wait();
  console.log(" Buyer purchased product");

  const updatedProduct = await buyerContract.getProduct(productId);
  console.log("🛒 Product details:", updatedProduct);

  console.log(" Balances after purchase:");
  await printBalances();

  console.log("\n Purchase history from blockchain:");
const events = await buyerContract.queryFilter("ProductPurchased");
  for (const e of events) {
    const { id, buyer, seller, price } = e.args;
    console.log(` Product #${id} bought by ${buyer} from ${seller} for ${ethers.formatEther(price)} ETH`);
}
  // const receipt = await tx2.wait();

  // console.log("Tx confirmed in block:", receipt.blockNumber);
  // console.log("Logs:", receipt.logs);

}

main().catch(console.error);