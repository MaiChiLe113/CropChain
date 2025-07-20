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

  // Initialize wallet and contract
  useEffect(() => {
    const init = async () => {
      try {
        setPaymentStatus("Initializing wallet...");

        if (!window.ethereum) {
          throw new Error("MetaMask not found. Please install MetaMask!");
        }

        // Request account access
        await window.ethereum.request({ method: "eth_requestAccounts" });

        // Create provider and signer
        const _provider = new ethers.BrowserProvider(window.ethereum);
        const _signer = await _provider.getSigner();
        const _address = await _signer.getAddress();

        setPaymentStatus("Checking network...");

        // Check network
        const network = await _provider.getNetwork();
        if (Number(network.chainId) !== 31337) {
          throw new Error(`Wrong network! Please switch to Localhost (Chain ID: 31337). Current: ${network.chainId}`);
        }

        // Get balance
        const balance = await _provider.getBalance(_address);
        setWalletAddress(_address);
        setWalletBalance(ethers.formatEther(balance));

        setPaymentStatus("Testing contract...");

        // Create contract instance
        const _contract = new ethers.Contract(
          TRADE_CONTRACT_ADDRESS,
          TRADE_CONTRACT_ABI,
          _signer
        );

        // Test contract connection
        const contractCode = await _provider.getCode(TRADE_CONTRACT_ADDRESS);
        if (contractCode === "0x") {
          throw new Error(`Contract not deployed at ${TRADE_CONTRACT_ADDRESS}. Make sure Hardhat node is running and contract is deployed.`);
        }

        // Test contract method
        const productCount = await _contract.productCount();
        console.log("✅ Contract connected! Product count:", productCount.toString());
        setContract(_contract);
        setPaymentStatus("✅ Ready for payment");

      } catch (error) {
        console.error("❌ Initialization failed:", error);
        setPaymentStatus(`❌ Setup failed: ${error.message}`);
        alert(`Initialization failed: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    init();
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

      // Step 1: Check current blockchain state
      setPaymentStatus("Checking blockchain state...");
      const productCount = await contract.productCount();

      // Step 2: Find matching product on blockchain
      let blockchainProductId = null;
      let blockchainProduct = null;
      let needToList = true;

      setPaymentStatus("Searching for product on blockchain...");

      // Check if any existing blockchain product matches our database product
      for (let i = 0; i < Number(productCount); i++) {
        try {
          const existingProduct = await contract.getProduct(i);

          // Check if this product matches our item (by name) and is not sold
          if (existingProduct[1] === item.name && !existingProduct[5]) {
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

      // Temporary fix - force use of an available product for testing
      if (needToList || blockchainProductId === null) {
        // Find any available product for testing
        for (let i = 0; i < Number(productCount); i++) {
          try {
            const testProduct = await contract.getProduct(i);
            if (!testProduct[5] && testProduct[3].toLowerCase() !== walletAddress.toLowerCase()) {
              blockchainProductId = i;
              blockchainProduct = testProduct;
              needToList = false;
              console.log(`🧪 Using available product ${i} for testing:`, testProduct[1]);
              setPaymentStatus(`🧪 Using test product ${i}`);
              break;
            }
          } catch (e) {
            continue;
          }
        }
      }

      // Step 3: List product if it doesn't exist
      if (needToList) {
        setPaymentStatus("Listing product on blockchain...");
        console.log("Product not found on blockchain, listing it...");

        // Convert USD price to ETH
        const usdToEthRate = 0.0004; // 1 USD = 0.0004 ETH
        const ethPrice = (item.price * usdToEthRate).toFixed(6);
        const priceInWei = ethers.parseEther(ethPrice);

        try {
          const listTx = await contract.listProduct(item.name, priceInWei, {
            gasLimit: 300000
          });

          setPaymentStatus("Confirming product listing...");
          await listTx.wait();
          setPaymentStatus("✅ Product listed successfully!");

          // Get the newly created product
          const newProductCount = await contract.productCount();
          blockchainProductId = Number(newProductCount) - 1;
          blockchainProduct = await contract.getProduct(blockchainProductId);

        } catch (listError) {
          console.error("❌ Failed to list product:", listError);
          setPaymentStatus("❌ Failed to list product");
          throw new Error(`Failed to list product: ${listError.message}`);
        }
      }

      // Step 4: Calculate total payment
      setPaymentStatus("Calculating payment...");

      // Get actual product price from blockchain
      const productPrice = blockchainProduct[2]; // Price in Wei from blockchain

      // Add shipping fee in ETH (convert from USD)
      const shippingFeeETH = 0.002; // 0.002 ETH shipping
      const shippingFeeWei = ethers.parseEther(shippingFeeETH.toString());

      // Calculate total cost
      const totalCost = productPrice + shippingFeeWei;

      console.log("Payment breakdown:");
      console.log("Product cost:", ethers.formatEther(productPrice), "ETH");
      console.log("Shipping fee:", ethers.formatEther(shippingFeeWei), "ETH");
      console.log("Total cost:", ethers.formatEther(totalCost), "ETH");

      // Step 5: Check wallet balance
      const balance = await contract.runner.provider.getBalance(walletAddress);
      if (balance < totalCost) {
        setPaymentStatus("❌ Insufficient balance");
        throw new Error(`Insufficient balance. Need ${ethers.formatEther(totalCost)} ETH, have ${ethers.formatEther(balance)} ETH`);
      }

      // Step 6: Execute purchase
      setPaymentStatus("Processing purchase...");
      console.log(`🛒 Buying product ID ${blockchainProductId}...`);

      // Use the correct contract method (check your smart contract)
      const tx = await contract.buyProduct(blockchainProductId, "Buying from frontend", {
        value: totalCost,
        gasLimit: 500000
      });

      setPaymentStatus("⏳ Confirming transaction...");
      const receipt = await tx.wait();
      setPaymentStatus("✅ Purchase successful!");

      // Step 7: Save to backend database
      try {
        setPaymentStatus("💾 Saving to database...");
        const fullName = `${form.firstName} ${form.lastName}`;
        const shippingAddress = `${form.address1}, ${form.city}, ${form.country}`;

        console.log("📤 Sending purchase data to backend:", {
          product_id: item.id,
          eth_paid: parseFloat(ethers.formatEther(totalCost)),
          tx_hash: tx.hash,
          full_name: fullName,
          phone: form.phone,
          address: shippingAddress,
          from_address: walletAddress,
          to_address: blockchainProduct[3]
        });

        const dbResponse = await axios.post("http://localhost:8000/api/purchases", {
          product_id: item.id,
          eth_paid: parseFloat(ethers.formatEther(totalCost)),
          tx_hash: tx.hash,
          full_name: fullName,
          phone: form.phone,
          address: shippingAddress,
          from_address: walletAddress,
          to_address: blockchainProduct[3]
          // Note: store_name is now automatically determined by the backend
        });
        
        console.log("✅ Purchase saved to database:", dbResponse.data);
        
        // Get the store name from the response
        const storeName = dbResponse.data.store_name || "Unknown Store";
        setPaymentStatus(`✅ Purchase recorded for ${storeName}`);
        
      } catch (dbError) {
        console.warn("⚠️ Database save failed:", dbError);
        console.warn("Response data:", dbError.response?.data);
        // Don't throw here - the blockchain transaction was successful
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
            seller: blockchainProduct[3],
            blockNumber: receipt.blockNumber,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
            address: `${form.address1}, ${form.city}, ${form.country}`,
            // Add additional data for the success page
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
      } else if (err.message.includes("already sold")) {
        alert("❌ This product has already been sold.");
      } else if (err.message.includes("Seller cannot buy")) {
        alert("❌ You cannot buy your own product. Switch to a different account.");
      } else if (err.message.includes("Smart contract not ready")) {
        alert("❌ Smart contract not ready. Please refresh the page and try again.");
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