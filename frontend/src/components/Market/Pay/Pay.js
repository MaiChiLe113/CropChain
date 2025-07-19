import React, { useState, useEffect } from "react";
import { Box, Button, Typography } from "@mui/material";
import { ethers } from "ethers";
import {
  TRADE_CONTRACT_ADDRESS,
  TRADE_CONTRACT_ABI,
} from "../../../constants/constants";
import { useLocation } from "react-router-dom";
import Form from "./Form";

export default function Pay() {

  const [contract, setContract] = useState(null);
  const [walletAddress, setWalletAddress] = useState("0x");
  const [walletBalance, setWalletBalance] = useState("0");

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

  const location = useLocation();
  const { item, quantity = 1 } = location.state || {};

  const isFormValid =
    regex.name.test(form.firstName) &&
    regex.name.test(form.lastName) &&
    regex.phone.test(form.phone) &&
    regex.address.test(form.address1);

  const ship = 0.1;
  const productTotal = item?.price * quantity || 0;
  const totalPrice = (productTotal + ship).toFixed(2);

  
  useEffect(() => {
    const init = async () => {
      if (window.ethereum) {
        const _provider = new ethers.BrowserProvider(window.ethereum);
        await window.ethereum.request({ method: "eth_requestAccounts" });
        const _signer = await _provider.getSigner();
        const _address = await _signer.getAddress();
        const _contract = new ethers.Contract(
          TRADE_CONTRACT_ADDRESS,
          TRADE_CONTRACT_ABI,
          _signer
        );
        const balance = await _provider.getBalance(_address);

        setWalletAddress(_address);
        setWalletBalance(ethers.formatEther(balance));
        setContract(_contract);
      }
    };
    init();
  }, []);

const handlePayment = async () => {
  try {
    if (!contract) throw new Error("Smart contract not ready.");
    if (!item || typeof item.id === "undefined") throw new Error("Product not found.");

    // Fetch product details from blockchain
    const productId = item.id;
    const product = await contract.getProduct(productId);
    const productPrice = ethers.toBigInt(product[2]); 
    const shippingFee = ethers.parseUnits("0.1", "ether");
    const totalPrice = productPrice + shippingFee;

    console.log(" Buying product:", {
      id: productId,
      name: product[1],
      price: productPrice.toString(),
      shipping: shippingFee.toString(),
      total: totalPrice.toString(),
    });

    // Perform transaction
    const tx = await contract.buyProduct(productId, "Buying from frontend", {
      value: totalPrice,
      gasLimit: 3_000_000,
    });

    console.log(" Transaction submitted:", tx.hash);
    await tx.wait();
    console.log(" Transaction confirmed!");

    alert(" Payment successful!");
    // Optionally update UI, reset form, or show success component
  } catch (err) {
    console.error(" Payment failed:", err);
    alert("Payment failed. Check console for details.");
  }
};


  if (!item) {
    return (
      <Box p={4}>
        <Typography variant="h5" color="error">
          Product not found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box padding={2} maxWidth={600} mx="auto">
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
    >
      Confirm Payment
    </Button>
    </Box>
  );
}