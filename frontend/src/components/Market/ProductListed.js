import { useEffect } from "react";
import { ethers } from "ethers";
import axios from "axios";
import { TRADE_ADDRESS, TRADE_ABI } from "./constants/constants";

useEffect(() => {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const contract = new ethers.Contract(TRADE_ADDRESS, TRADE_ABI, provider);

  const handleProductListed = async (id, name, price, seller) => {
    try {
      await axios.post("http://localhost:8000/api/products", {
        id: Number(id),
        title: name,
        price: Number(price) / 1e18,
        unit: "kg", 
        image: "https://via.placeholder.com/300",
        seller: seller.toLowerCase(),
      });
      console.log("Synced new product to DB:", name);
    } catch (error) {
      console.error("Sync failed:", error);
    }
  };

  contract.on("ProductListed", handleProductListed);

  return () => {
    contract.removeAllListeners("ProductListed");
  };
}, []);
