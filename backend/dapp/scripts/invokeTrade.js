const { ethers } = require("ethers");
const axios = require("axios");
const contractJson = require("../artifacts/contracts/Trade.sol/Trade.json");

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const sellerKey = "0xdf57089febbacf7ba0bc227dafbffa9fc08a93fdc68e1e42411a14efcf23656e";
const buyerKey = "0xde9be858da4a475276426320d5e9262ecfc3ba460bfac56360bfa6c4c28b4ee0";

const seller = new ethers.Wallet(sellerKey, provider);
const buyer = new ethers.Wallet(buyerKey, provider);

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const sellerContract = new ethers.Contract(contractAddress, contractJson.abi, seller);
const buyerContract = new ethers.Contract(contractAddress, contractJson.abi, buyer);

async function printBalances() {
  const sellerBalance = await provider.getBalance(seller.address);
  const buyerBalance = await provider.getBalance(buyer.address);
  console.log(` Seller Balance: ${ethers.formatEther(sellerBalance)} ETH`);
  console.log(` Buyer  Balance: ${ethers.formatEther(buyerBalance)} ETH`);
}

async function fetchProductFromAPI() {
  const response = await axios.get("http://localhost:8000/api/products");
  const product = response.data[0]; // get first product
  if (!product) throw new Error(" No product found in API");
  return product;
}

async function main() {
  console.log(" Seller:", seller.address);
  console.log(" Buyer:", buyer.address);

  console.log(" Balances before purchase:");
  await printBalances();

  //  Get product from FastAPI
  const product = await fetchProductFromAPI();
  console.log(" Product from API:", product);

  const tx1 = await sellerContract.listProduct(product.name, ethers.parseEther(product.price.toString()));
  await tx1.wait();
  console.log(" Seller listed product");

  const count = await buyerContract.productCount();
  const productId = Number(count) - 1;

  const tx2 = await buyerContract.buyProduct(productId, "Buying via API", {
    value: ethers.parseEther(product.price.toString()),
  });
  await tx2.wait();
  console.log("Buyer purchased product");

  const updatedProduct = await buyerContract.getProduct(productId);
  console.log(" Product on-chain:", updatedProduct);

  console.log(" Balances after purchase:");
  await printBalances();
}

main().catch(console.error);
