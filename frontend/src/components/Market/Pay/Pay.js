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

  console.log("Item received in Pay component:", item);

  const isFormValid =
    regex.name.test(form.firstName) &&
    regex.name.test(form.lastName) &&
    regex.phone.test(form.phone) &&
    regex.address.test(form.address1);

  const ship = 0.1;
  const productTotal = item?.price * quantity || 0;
  const totalPrice = (productTotal + ship).toFixed(2);

  // Initialize wallet and contract
  useEffect(() => {
    const init = async () => {
      try {
        console.log("Initializing wallet and contract...");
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

        console.log("Connected wallet:", _address);
        setPaymentStatus("Checking network...");
        
        // Check network
        const network = await _provider.getNetwork();
        console.log("Connected to network:", {
          name: network.name,
          chainId: Number(network.chainId)
        });
        
        if (Number(network.chainId) !== 31337) {
          throw new Error(`Wrong network! Please switch to Localhost (Chain ID: 31337). Current: ${network.chainId}`);
        }
        
        // Get balance
        const balance = await _provider.getBalance(_address);
        setWalletAddress(_address);
        setWalletBalance(ethers.formatEther(balance));
        
        console.log("Wallet balance:", ethers.formatEther(balance), "ETH");
        setPaymentStatus("Testing contract...");
        
        // Create contract instance
        const _contract = new ethers.Contract(
          TRADE_CONTRACT_ADDRESS,
          TRADE_CONTRACT_ABI,
          _signer
        );
        
        // Test contract connection
        console.log("Testing contract connection...");
        const contractCode = await _provider.getCode(TRADE_CONTRACT_ADDRESS);
        
        if (contractCode === "0x") {
          throw new Error(`Contract not deployed at ${TRADE_CONTRACT_ADDRESS}. Make sure Hardhat node is running and contract is deployed.`);
        }
        
        // Test contract method
        try {
          const productCount = await _contract.productCount();
          console.log("✅ Contract connected! Product count:", productCount.toString());
          setContract(_contract);
          setPaymentStatus("✅ Ready for payment");
        } catch (contractError) {
          console.error("❌ Contract method test failed:", contractError);
          throw new Error(`Contract ABI mismatch or contract error: ${contractError.message}`);
        }
        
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

  // Comprehensive diagnostic function
  const runFullDiagnostic = async () => {
    console.log("RUNNING FULL DIAGNOSTIC...");
    
    const diagnosticResults = {
      metamask: "❌ Not checked",
      network: "❌ Not checked", 
      wallet: "❌ Not checked",
      contract: "❌ Not checked",
      balance: "❌ Not checked",
      hardhat: "❌ Not checked"
    };

    try {
      // 1. Check MetaMask
      console.log("1️. Checking MetaMask...");
      if (!window.ethereum) {
        throw new Error("MetaMask not found");
      }
      diagnosticResults.metamask = "✅ MetaMask found";
      console.log("✅ MetaMask found");

      // 2. Check network
      console.log("2️. Checking network...");
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      const chainIdNumber = parseInt(chainId, 16);
      console.log(" Chain ID:", chainIdNumber);
      
      if (chainIdNumber === 31337) {
        diagnosticResults.network = "✅ Correct network (31337)";
      } else {
        diagnosticResults.network = `❌ Wrong network (${chainIdNumber}). Need 31337`;
      }

      // 3. Check wallet connection
      console.log("3️.Checking wallet...");
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      if (accounts.length > 0) {
        diagnosticResults.wallet = `✅ Connected: ${accounts[0]}`;
        console.log(" Connected account:", accounts[0]);
      } else {
        diagnosticResults.wallet = "❌ No accounts connected";
      }

      // 4. Check Hardhat node
      console.log("4️.Checking Hardhat node...");
      try {
        const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
        const blockNumber = await provider.getBlockNumber();
        diagnosticResults.hardhat = `✅ Hardhat running (block: ${blockNumber})`;
        console.log("🟢 Hardhat node running, current block:", blockNumber);
      } catch (hardhatError) {
        diagnosticResults.hardhat = "❌ Hardhat node not responding";
        console.error("🔴 Hardhat node error:", hardhatError.message);
      }

      // 5. Check contract
      console.log("5️.Checking contract...");
      if (contract) {
        try {
          const productCount = await contract.productCount();
          const contractBalance = await contract.runner.provider.getBalance(TRADE_CONTRACT_ADDRESS);
          diagnosticResults.contract = `✅ Contract working (${productCount} products)`;
          console.log("Contract status:", {
            address: TRADE_CONTRACT_ADDRESS,
            productCount: productCount.toString(),
            balance: ethers.formatEther(contractBalance) + " ETH"
          });
        } catch (contractError) {
          diagnosticResults.contract = `❌ Contract error: ${contractError.message}`;
          console.error("Contract error:", contractError);
        }
      } else {
        diagnosticResults.contract = "❌ Contract not initialized";
      }

      // 6. Check wallet balance
      console.log("6️.Checking wallet balance...");
      if (contract && walletAddress) {
        try {
          const balance = await contract.runner.provider.getBalance(walletAddress);
          const balanceETH = ethers.formatEther(balance);
          diagnosticResults.balance = `✅ Balance: ${balanceETH} ETH`;
          console.log("Wallet balance:", balanceETH, "ETH");
        } catch (balanceError) {
          diagnosticResults.balance = `❌ Balance check failed: ${balanceError.message}`;
        }
      } else {
        diagnosticResults.balance = "❌ Cannot check balance (no contract/address)";
      }

      // Display results
      console.log("DIAGNOSTIC RESULTS:");
      console.log("====================");
      Object.entries(diagnosticResults).forEach(([key, value]) => {
        console.log(`${key.toUpperCase()}: ${value}`);
      });

      // Create summary alert
      const hasErrors = Object.values(diagnosticResults).some(result => result.includes("❌"));
      const summary = Object.entries(diagnosticResults)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');

      alert(`Diagnostic Complete!\n\n${summary}\n\n${hasErrors ? '❌ Issues found - check console for details' : '✅ All systems operational'}`);

    } catch (error) {
      console.error(" Diagnostic failed:", error);
      alert(`Diagnostic failed: ${error.message}`);
    }
  };

  // Debug existing product function
  const debugExistingProduct = async () => {
    try {
      console.log("DEBUGGING EXISTING PRODUCT...");
      
      if (!contract) {
        alert("Contract not ready");
        return;
      }

      // Get product count
      const productCount = await contract.productCount();
      console.log("Total products:", productCount.toString());

      // Check product 0 (the one that exists)
      if (Number(productCount) > 0) {
        const product0 = await contract.getProduct(0);
        console.log("Product 0 details:", {
          id: product0[0].toString(),
          name: product0[1],
          price: ethers.formatEther(product0[2]) + " ETH",
          seller: product0[3],
          buyer: product0[4],
          isSold: product0[5]
        });

        // Check if it's the same as our current item
        console.log("Current item:", {
          name: item.name,
          price: item.price
        });

        // Check if names match
        const namesMatch = product0[1] === item.name;
        console.log("Names match:", namesMatch);

        // Check if already sold
        if (product0[5]) {
          console.log("❌ Product 0 is already SOLD!");
          alert("❌ Product 0 is already sold! That's why the purchase is failing.");
        } else {
          console.log("✅ Product 0 is available for purchase");
          
          // Try to buy it manually
          const productPrice = ethers.toBigInt(product0[2]);
          const shippingFee = ethers.parseEther("0.1");
          const totalPrice = productPrice + shippingFee;
          
          console.log("Would cost:", ethers.formatEther(totalPrice), "ETH");
          
          // Check if seller is same as buyer (cannot buy own product)
          if (product0[3].toLowerCase() === walletAddress.toLowerCase()) {
            console.log("❌ You are the SELLER of this product! You cannot buy your own product.");
            alert("❌ You cannot buy your own product! That's why it's failing.");
          } else {
            console.log("Different seller, purchase should work");
          }
        }
      } else {
        console.log("No products exist on blockchain");
        alert("No products exist - your item will be listed first");
      }

    } catch (error) {
      console.error("❌ Debug failed:", error);
      alert(`Debug failed: ${error.message}`);
    }
  };

  const debugAllProducts = async () => {
    try {
      console.log("🔍 DEBUGGING ALL PRODUCTS...");
      
      if (!contract) {
        alert("Contract not ready");
        return;
      }

      const productCount = await contract.productCount();
      console.log("Total products:", productCount.toString());

      // Check all products
      for (let i = 0; i < Number(productCount); i++) {
        try {
          const product = await contract.getProduct(i);
          console.log(`📦 Product ${i}:`, {
            id: product[0].toString(),
            name: product[1],
            price: ethers.formatEther(product[2]) + " ETH",
            seller: product[3],
            buyer: product[4],
            isSold: product[5]
          });

          // Check if this matches your current item
          if (product[1] === item?.name) {
            console.log(`🎯 Product ${i} MATCHES current item: ${item.name}`);
            console.log(`🔍 Seller: ${product[3]}`);
            console.log(`🔍 Current wallet: ${walletAddress}`);
            console.log(`🔍 Can buy: ${product[3].toLowerCase() !== walletAddress.toLowerCase()}`);
          }
        } catch (e) {
          console.log(`❌ Error reading Product ${i}:`, e.message);
        }
      }
    } catch (error) {
      console.error("❌ Debug failed:", error);
    }
  };

  // Main payment function with comprehensive error handling
  const handlePayment = async () => {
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
      console.log("Current products on blockchain:", productCount.toString());

      // Step 2: Check if the database product exists on blockchain
      let blockchainProductId = null;
      let blockchainProduct = null;
      let needToList = true;

      setPaymentStatus("Searching for product on blockchain...");

      // Check if any existing blockchain product matches our database product
      for (let i = 0; i < Number(productCount); i++) {
        try {
          const existingProduct = await contract.getProduct(i);
          console.log(`Blockchain product ${i}:`, {
            name: existingProduct[1],
            price: ethers.formatEther(existingProduct[2]),
            isSold: existingProduct[5]
          });

          // Check if this product matches our item (by name for now)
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

      // Step 3: List product if it doesn't exist
      if (needToList) {
        setPaymentStatus("Listing product on blockchain...");
        console.log("Product not found on blockchain, listing it...");
        
        // Convert USD price to ETH (you can adjust this rate)
        const usdToEthRate = 0.0004; // 1 USD = 0.0004 ETH
        const ethPrice = (item.price * usdToEthRate).toFixed(6);
        const priceInWei = ethers.parseEther(ethPrice);
        
        console.log("Listing with price:", {
          usd: item.price,
          eth: ethPrice,
          wei: priceInWei.toString()
        });

        try {
          const listTx = await contract.listProduct(item.name, priceInWei, {
            gasLimit: 300000
          });
          
          setPaymentStatus("Confirming product listing...");
          console.log("Listing transaction:", listTx.hash);
          await listTx.wait();
          console.log("✅ Product listed successfully!");
          setPaymentStatus("✅ Product listed successfully!");
          
          // Get the newly created product
          const newProductCount = await contract.productCount();
          blockchainProductId = Number(newProductCount) - 1;
          blockchainProduct = await contract.getProduct(blockchainProductId);
          
          console.log("New product created:", {
            id: blockchainProductId,
            name: blockchainProduct[1],
            price: ethers.formatEther(blockchainProduct[2]),
            seller: blockchainProduct[3]
          });
          
        } catch (listError) {
          console.error("❌ Failed to list product:", listError);
          setPaymentStatus("❌ Failed to list product");
          throw new Error(`Failed to list product: ${listError.message}`);
        }
      }

      // Step 4: Calculate total payment
      setPaymentStatus("Calculating payment...");
      const productPrice = ethers.toBigInt(blockchainProduct[2]);
      const shippingFee = ethers.parseEther("0.1");
      const totalPriceWei = productPrice + shippingFee;

      console.log("Payment breakdown:", {
        productETH: ethers.formatEther(productPrice),
        shippingETH: ethers.formatEther(shippingFee),
        totalETH: ethers.formatEther(totalPriceWei)
      });

      // Step 5: Check wallet balance
      const balance = await contract.runner.provider.getBalance(walletAddress);
      console.log("Wallet balance:", ethers.formatEther(balance), "ETH");
      
      if (balance < totalPriceWei) {
        setPaymentStatus("❌ Insufficient balance");
        throw new Error(`Insufficient balance. Need ${ethers.formatEther(totalPriceWei)} ETH, have ${ethers.formatEther(balance)} ETH`);
      }

      // Step 6: Buy the product
      setPaymentStatus(" Processing purchase...");
      console.log(` Buying product ID ${blockchainProductId}...`);
      
      const tx = await contract.buyProduct(blockchainProductId, "Buying from frontend", {
        value: totalPriceWei,
        gasLimit: 500000
      });

      setPaymentStatus(" Confirming transaction...");
      console.log(" Purchase transaction:", tx.hash);
      const receipt = await tx.wait();
      console.log("✅ Purchase successful!");
      setPaymentStatus("✅ Purchase successful!");

      // Step 7: Save to backend database
      try {
        setPaymentStatus(" Saving to database...");
        const fullName = `${form.firstName} ${form.lastName}`;
        const shippingAddress = `${form.address1}, ${form.city}, ${form.country}`;
        
        await axios.post("http://localhost:8000/api/purchases", {
          product_id: item.id, // Database product ID
          eth_paid: ethers.formatEther(totalPriceWei),
          tx_hash: tx.hash,
          full_name: fullName,
          phone: form.phone,
          address: shippingAddress,
          from_address: walletAddress,
          to_address: blockchainProduct[3], // Seller address
          store_name: "CropChain Store"
        });
        console.log("✅ Purchase saved to database");
      } catch (dbError) {
        console.warn(" Database save failed:", dbError);
      }

      setPaymentStatus(" Redirecting to success page...");
      
      // Step 8: Navigate to success page
      setTimeout(() => {
        navigate("/paydone", {
          state: {
            txHash: tx.hash,
            product: item.name,
            quantity: 1,
            unitPrice: item.price,
            price: ethers.formatEther(totalPriceWei),
            buyer: walletAddress,
            seller: blockchainProduct[3],
            blockNumber: receipt.blockNumber,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
            address: `${form.address1}, ${form.city}, ${form.country}`,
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

      {/* Debug tools - remove these in production */}
      <Box sx={{ my: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button onClick={runFullDiagnostic} variant="outlined" color="error" size="small">
           Run Diagnostic
        </Button>
        <Button onClick={debugExistingProduct} variant="outlined" color="warning" size="small">
          Debug Product
        </Button>
      </Box>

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
      <Button onClick={debugAllProducts} variant="outlined" color="info" size="small">
       Debug All Products
      </Button>
    </Box>

  );
}