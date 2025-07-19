const { ethers } = require("ethers");
const axios = require("axios");
const {
  TRADE_CONTRACT_ADDRESS,
  TRADE_CONTRACT_ABI,
  RPC_URL,
  SELLER_KEY,
  BUYER_KEY,
  BACKEND_API
} = require("../../../frontend/src/constants/constants");

const provider = new ethers.JsonRpcProvider(RPC_URL);
const seller = new ethers.Wallet(SELLER_KEY, provider);
const buyer = new ethers.Wallet(BUYER_KEY, provider);

const sellerContract = new ethers.Contract(TRADE_CONTRACT_ADDRESS, TRADE_CONTRACT_ABI, seller);
const buyerContract = new ethers.Contract(TRADE_CONTRACT_ADDRESS, TRADE_CONTRACT_ABI, buyer);

async function printBalances() {
  const sellerBalance = await provider.getBalance(seller.address);
  const buyerBalance = await provider.getBalance(buyer.address);
  console.log(` Seller Balance: ${ethers.formatEther(sellerBalance)} ETH`);
  console.log(` Buyer  Balance: ${ethers.formatEther(buyerBalance)} ETH`);
}

async function fetchProductFromAPI() {
  const response = await axios.get(BACKEND_API);
  const product = response.data[0];
  if (!product) throw new Error(" No product found in API");
  return product;
}

async function main() {
  console.log(" Seller:", seller.address);
  console.log(" Buyer:", buyer.address);

  console.log(" Balances before purchase:");
  await printBalances();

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
  console.log(" Buyer purchased product");

  const updatedProduct = await buyerContract.getProduct(productId);
  console.log(" Product on-chain:", updatedProduct);

  console.log(" Balances after purchase:");
  await printBalances();
}

main().catch(console.error);