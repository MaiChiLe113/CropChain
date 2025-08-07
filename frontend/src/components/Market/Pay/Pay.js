// frontend/src/components/Market/Pay/Pay.js - Updated for new purchases backend
import React, { useState, useEffect } from "react";
import { Box, Button, Typography } from "@mui/material";
import { ethers } from "ethers";
import axios from "axios";
import {
  TRADE_CONTRACT_ADDRESS,
  TRADE_CONTRACT_ABI,
} from "../../../constants/constants";
import { useLocation, useNavigate } from "react-router-dom";
import Form from "./Form";

export default function Pay() {
  const [contract, setContract] = useState(null);
  const [walletAddress, setWalletAddress] = useState("0x");
  const [walletBalance, setWalletBalance] = useState("0");
  const [loading, setLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    country: "",
  });

  const regex = {
    name: /^[A-Za-z\s]+$/,
    phone: /^[0-9]{8,15}$/,
    address: /.+/,
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Get item from location state
  const location = useLocation();
  const navigate = useNavigate();
  const { item, quantity = 1 } = location.state || {};

  const isFormValid =
    regex.name.test(form.firstName) &&
    regex.name.test(form.lastName) &&
    regex.phone.test(form.phone) &&
    regex.address.test(form.address1);

  const [showETHPrice, setShowETHPrice] = useState(false);

  // Constants for pricing
  const USD_TO_ETH_RATE = 0.0004; // 1 USD = 0.0004 ETH (same as blockchain setup)
  const SHIPPING_FEE_ETH = 0.002; // 0.002 ETH shipping
  const SHIPPING_FEE_USD = SHIPPING_FEE_ETH / USD_TO_ETH_RATE; // Convert to USD ($5)

  // Calculate prices
  const productTotal = item?.price * quantity || 0;
  const totalPriceUSD = (productTotal + SHIPPING_FEE_USD).toFixed(2);

  // ETH calculations for display
  const productTotalETH = (productTotal * USD_TO_ETH_RATE).toFixed(6);
  const totalPriceETH = ((productTotal * USD_TO_ETH_RATE) + SHIPPING_FEE_ETH).toFixed(6);

  // Update the ship variable to match display currency
  const ship = showETHPrice ? SHIPPING_FEE_ETH : SHIPPING_FEE_USD;
  const totalPrice = showETHPrice ? totalPriceETH : totalPriceUSD;

 // Replace your useEffect in Pay.js with this version that includes timeouts

useEffect(() => {
  const initWithTimeout = async () => {
    const timeout = (ms, operation) => {
      return Promise.race([
        operation,
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error(`Timeout: ${ms}ms exceeded`)), ms)
        )
      ]);
    };

    try {
      setPaymentStatus("Starting initialization...");
      console.log("🚀 Starting Pay component initialization");

      // Step 1: Check MetaMask (5 second timeout)
      setPaymentStatus("Checking MetaMask...");
      await timeout(5000, (async () => {
        if (!window.ethereum) {
          throw new Error("MetaMask not found. Please install MetaMask!");
        }
        console.log("✅ MetaMask detected");
      })());

      // Step 2: Request account access (10 second timeout)
      setPaymentStatus("Requesting account access...");
      await timeout(10000, 
        window.ethereum.request({ method: "eth_requestAccounts" })
      );
      console.log("✅ Account access granted");

      // Step 3: Create provider (5 second timeout)
      setPaymentStatus("Creating provider...");
      const _provider = await timeout(5000, (async () => {
        const provider = new ethers.BrowserProvider(window.ethereum);
        console.log("✅ Provider created");
        return provider;
      })());

      // Step 4: Get signer (5 second timeout)
      setPaymentStatus("Getting signer...");
      const _signer = await timeout(5000, _provider.getSigner());
      console.log("✅ Signer obtained");

      // Step 5: Get address (5 second timeout)
      setPaymentStatus("Getting wallet address...");
      const _address = await timeout(5000, _signer.getAddress());
      console.log("✅ Wallet address:", _address);

      // Step 6: Check network (5 second timeout)
      setPaymentStatus("Checking network...");
      const network = await timeout(5000, _provider.getNetwork());
      console.log("🌐 Network info:", {
        name: network.name,
        chainId: network.chainId,
        expected: 31337
      });
      
      if (Number(network.chainId) !== 31337) {
        throw new Error(`Wrong network! Please switch to Localhost (Chain ID: 31337). Current: ${network.chainId}`);
      }

      // Step 7: Get balance (5 second timeout)
      setPaymentStatus("Getting wallet balance...");
      const balance = await timeout(5000, _provider.getBalance(_address));
      setWalletAddress(_address);
      setWalletBalance(ethers.formatEther(balance));
      console.log("✅ Balance:", ethers.formatEther(balance), "ETH");

      // Step 8: Check contract exists (5 second timeout)
      setPaymentStatus("Checking contract...");
      const contractCode = await timeout(5000, _provider.getCode(TRADE_CONTRACT_ADDRESS));
      console.log("📦 Contract code length:", contractCode.length);
      
      if (contractCode === "0x") {
        throw new Error(`Contract not deployed at ${TRADE_CONTRACT_ADDRESS}`);
      }
      console.log("✅ Contract exists");

      // Step 9: Create contract instance (no timeout needed)
      setPaymentStatus("Creating contract instance...");
      const _contract = new ethers.Contract(
        TRADE_CONTRACT_ADDRESS,
        TRADE_CONTRACT_ABI,
        _signer
      );
      console.log("✅ Contract instance created");

      // Step 10: Test contract method (10 second timeout)
      setPaymentStatus("Testing contract method...");
      try {
        const productCount = await timeout(10000, _contract.productCount());
        console.log("✅ Contract method test successful:", productCount.toString());
        setContract(_contract);
        setPaymentStatus("✅ Ready for payment");
      } catch (contractError) {
        console.log("⚠️ Contract method failed, but continuing:", contractError.message);
        setContract(_contract);
        setPaymentStatus("⚠️ Contract connected (method test failed)");
      }

    } catch (error) {
      console.error("❌ Initialization failed:", error);
      
      // Specific error handling
      if (error.message.includes("Timeout")) {
        setPaymentStatus(`❌ Timeout: ${error.message}`);
        alert(`Connection timeout: ${error.message}\n\nPossible causes:\n1. Hardhat node not running\n2. MetaMask not responding\n3. Network connection issues`);
      } else if (error.message.includes("MetaMask")) {
        setPaymentStatus("❌ MetaMask error");
        alert(`MetaMask error: ${error.message}`);
      } else if (error.message.includes("network")) {
        setPaymentStatus("❌ Network error");
        alert(`Network error: ${error.message}`);
      } else {
        setPaymentStatus(`❌ Error: ${error.message}`);
        alert(`Initialization failed: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  initWithTimeout();
}, []);

  // Main payment function
  
const handlePayment = async () => {
  if (item.stock === 0) {
    alert("Sorry, this product is out of stock!");
    navigate("/market");
    return;
  }
  if (item.stock < quantity) {
    alert(`Sorry, only ${item.stock} items available. You requested ${quantity}.`);
    return;
  }

  try {
    setPaymentStatus("Checking requirements...");

    if (!contract) {
      throw new Error("Smart contract not ready. Please refresh and try again.");
    }
    if (!item || typeof item.id === "undefined") {
      throw new Error("Product not found. Please go back and select a product.");
    }

    console.log("Starting payment for:", {
      databaseId: item.id,
      name: item.name,
      price: item.price,
      buyer: walletAddress
    });

    // Step 1: Get product count using multiple possible methods
    setPaymentStatus("Checking blockchain state...");
    let productCount = 0;
    
    try {
      if (typeof contract.productCount === 'function') {
        productCount = await contract.productCount();
      } else if (typeof contract.getProductCount === 'function') {
        productCount = await contract.getProductCount();
      } else if (typeof contract.totalProducts === 'function') {
        productCount = await contract.totalProducts();
      } else {
        console.log("⚠️ No product count method found, assuming 0 products");
        productCount = 0;
      }
    } catch (countError) {
      console.log("⚠️ Could not get product count:", countError.message);
      productCount = 0;
    }

    console.log("Current product count:", Number(productCount));

    // Step 2: Try to find existing product or list new one
    let blockchainProductId = null;
    let blockchainProduct = null;
    let needToList = true;

    if (Number(productCount) > 0) {
      setPaymentStatus("Searching for product on blockchain...");

      // Check if any existing blockchain product matches our database product
      for (let i = 0; i < Number(productCount); i++) {
        try {
          let existingProduct;
          
          // Try different getProduct method patterns
          if (typeof contract.getProduct === 'function') {
            existingProduct = await contract.getProduct(i);
          } else if (typeof contract.products === 'function') {
            existingProduct = await contract.products(i);
          } else {
            console.log("⚠️ No getProduct method found");
            break;
          }

          // Check if this product matches our item and is available
          if (existingProduct && existingProduct[1] === item.name && !existingProduct[5]) {
            blockchainProductId = i;
            blockchainProduct = existingProduct;
            needToList = false;
            console.log(`✅ Found matching product on blockchain: ID ${i}`);
            setPaymentStatus(`✅ Found product on blockchain!`);
            break;
          }
        } catch (e) {
          console.log(`❌ Error checking product ${i}:`, e.message);
        }
      }
    }

    // Step 3: List product if needed
    if (needToList) {
      setPaymentStatus("Listing product on blockchain...");
      console.log("Product not found on blockchain, listing it...");

      // Convert USD price to ETH
      const usdToEthRate = 0.0004; // 1 USD = 0.0004 ETH
      const ethPrice = (item.price * usdToEthRate).toFixed(6);
      const priceInWei = ethers.parseEther(ethPrice);

      try {
        let listTx;
        
        // Try different listing method names
        if (typeof contract.listProduct === 'function') {
          listTx = await contract.listProduct(item.name, priceInWei, {
            gasLimit: 300000
          });
        } else if (typeof contract.addProduct === 'function') {
          listTx = await contract.addProduct(item.name, priceInWei, {
            gasLimit: 300000
          });
        } else {
          throw new Error("No product listing method found in contract");
        }

        setPaymentStatus("Confirming product listing...");
        await listTx.wait();
        setPaymentStatus("✅ Product listed successfully!");

        // Get the newly created product
        const newProductCount = await (contract.productCount?.() || contract.getProductCount?.() || Promise.resolve(1));
        blockchainProductId = Number(newProductCount) - 1;
        
        // Get the product details
        if (typeof contract.getProduct === 'function') {
          blockchainProduct = await contract.getProduct(blockchainProductId);
        } else if (typeof contract.products === 'function') {
          blockchainProduct = await contract.products(blockchainProductId);
        }

      } catch (listError) {
        console.error("❌ Failed to list product:", listError);
        setPaymentStatus("❌ Failed to list product");
        throw new Error(`Failed to list product: ${listError.message}`);
      }
    }

    // Step 4: Calculate payment
    setPaymentStatus("Calculating payment...");

    // Get product price from blockchain (or fallback to calculated price)
    let productPrice;
    if (blockchainProduct && blockchainProduct[2]) {
      productPrice = blockchainProduct[2]; // Price from blockchain
    } else {
      // Fallback: calculate price
      const usdToEthRate = 0.0004;
      const ethPrice = (item.price * usdToEthRate).toFixed(6);
      productPrice = ethers.parseEther(ethPrice);
    }

    // Add shipping fee
    const shippingFeeETH = 0.002;
    const shippingFeeWei = ethers.parseEther(shippingFeeETH.toString());
    const totalCost = productPrice + shippingFeeWei;

    console.log("Payment breakdown:");
    console.log("Product cost:", ethers.formatEther(productPrice), "ETH");
    console.log("Shipping fee:", ethers.formatEther(shippingFeeWei), "ETH");
    console.log("Total cost:", ethers.formatEther(totalCost), "ETH");

    // Step 5: Check balance
    const balance = await contract.runner.provider.getBalance(walletAddress);
    if (balance < totalCost) {
      setPaymentStatus("❌ Insufficient balance");
      throw new Error(`Insufficient balance. Need ${ethers.formatEther(totalCost)} ETH, have ${ethers.formatEther(balance)} ETH`);
    }

    // Step 6: Execute purchase
    setPaymentStatus("Processing purchase...");
    console.log(`🛒 Buying product ID ${blockchainProductId}...`);

    let tx;
    if (typeof contract.buyProduct === 'function') {
      tx = await contract.buyProduct(blockchainProductId, "Buying from frontend", {
        value: totalCost,
        gasLimit: 500000
      });
    } else if (typeof contract.purchaseProduct === 'function') {
      tx = await contract.purchaseProduct(blockchainProductId, {
        value: totalCost,
        gasLimit: 500000
      });
    } else {
      throw new Error("No buy/purchase method found in contract");
    }

    setPaymentStatus("⏳ Confirming transaction...");
    const receipt = await tx.wait();
    setPaymentStatus("✅ Purchase successful!");

    // Step 7: Save to database
    try {
      setPaymentStatus("💾 Saving to database...");
      const fullName = `${form.firstName} ${form.lastName}`;
      const shippingAddress = `${form.address1}, ${form.city}, ${form.country}`;

      const dbResponse = await axios.post("http://localhost:8000/api/purchases", {
        product_id: item.id,
        eth_paid: parseFloat(ethers.formatEther(totalCost)),
        tx_hash: tx.hash,
        full_name: fullName,
        phone: form.phone,
        address: shippingAddress,
        from_address: walletAddress,
        to_address: blockchainProduct?.[3] || "0x0000000000000000000000000000000000000000"
      });
      
      console.log("✅ Purchase saved to database:", dbResponse.data);
      setPaymentStatus(`✅ Purchase recorded successfully`);
      
    } catch (dbError) {
      console.warn("⚠️ Database save failed:", dbError);
      setPaymentStatus("⚠️ Blockchain success, database save failed");
    }

    setPaymentStatus("🎉 Redirecting to success page...");

    // Step 8: Navigate to success page
    setTimeout(() => {
      navigate("/paydone", {
        state: {
          txHash: tx.hash,
          product: item.name,
          quantity: 1,
          unitPrice: item.price,
          price: ethers.formatEther(totalCost),
          buyer: walletAddress,
          seller: blockchainProduct?.[3] || "Unknown",
          blockNumber: receipt.blockNumber,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString(),
          address: `${form.address1}, ${form.city}, ${form.country}`,
          fullName: `${form.firstName} ${form.lastName}`,
          phone: form.phone,
          productId: item.id
        },
      });
    }, 1000);

  } catch (err) {
    console.error("❌ Payment failed:", err);
    setPaymentStatus("❌ Payment failed");

    if (err.message.includes("user rejected")) {
      alert("❌ Transaction was rejected by user.");
    } else if (err.message.includes("insufficient funds")) {
      alert("❌ Insufficient funds for this transaction.");
    } else {
      alert(`❌ Payment failed: ${err.message}`);
    }
  }
};

  // Show loading state
  if (loading) {
    return (
      <Box p={4} textAlign="center">
        <Typography>Loading wallet...</Typography>
        {paymentStatus && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            {paymentStatus}
          </Typography>
        )}
      </Box>
    );
  }

  // Check if item exists
  if (!item) {
    return (
      <Box p={4} textAlign="center">
        <Typography variant="h5" color="error">
          No product selected. Please go back and select a product.
        </Typography>
        <Button onClick={() => navigate("/market")} sx={{ mt: 2 }}>
          Back to Market
        </Button>
      </Box>
    );
  }

  return (
    <Box padding={2} maxWidth={600} mx="auto">
      {/* Status display */}
      {paymentStatus && (
        <Typography
          variant="body2"
          sx={{
            mt: 1,
            p: 1,
            bgcolor: paymentStatus.includes("❌") ? '#ffebee' : '#e8f5e8',
            borderRadius: 1,
            color: paymentStatus.includes("❌") ? '#d32f2f' : '#2e7d32'
          }}
        >
          {paymentStatus}
        </Typography>
      )}

      {/* Information panel */}
      <Box sx={{ mt: 2, p: 2, bgcolor: '#e3f2fd', borderRadius: 2 }}>
        <Typography variant="body2" color="info.main">
          <strong>Note:</strong> If this is the first time purchasing this product,
          it will be automatically listed on the blockchain first, then purchased.
          Make sure you're using a different account than the seller.
        </Typography>
      </Box>
      
      <Form
        item={item}
        quantity={quantity}
        form={form}
        handleChange={handleChange}
        isFormValid={isFormValid}
        ship={ship}
        productTotal={productTotal}
        totalPrice={totalPrice}
        walletAddress={walletAddress}
        walletBalance={walletBalance}
        // Add these new props:
        showETHPrice={showETHPrice}
        setShowETHPrice={setShowETHPrice}
        productTotalETH={productTotalETH}
        totalPriceETH={totalPriceETH}
        USD_TO_ETH_RATE={USD_TO_ETH_RATE}
        SHIPPING_FEE_ETH={SHIPPING_FEE_ETH}
        SHIPPING_FEE_USD={SHIPPING_FEE_USD}
      />

      <Button
        sx={{ height: 50, mt: 2 }}
        variant="contained"
        color="primary"
        disabled={!isFormValid || !contract}
        onClick={handlePayment}
        fullWidth
      >
        {!contract ? "Connecting..." : "Confirm Payment"}
      </Button>
    </Box>
  );
}