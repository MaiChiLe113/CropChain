import { TRADE_ADDRESS, TRADE_ABI } from "./constants/constants";
import { ethers } from "ethers";
import axios from "axios";

useEffect(() => {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const contract = new ethers.Contract(TRADE_ADDRESS, TRADE_ABI, provider);

  contract.on("ProductListed", async (id, name, price, seller) => {
    try {
      await axios.post("http://localhost:8000/api/products", {
        id: Number(id),
        title: name,
        price: Number(price) / 1e18, // Assuming price is in wei
        unit: "kg", // or whatever you use
        image: "https://via.placeholder.com/300", // default or optional
        seller: seller.toLowerCase(),
      });
      console.log("✅ Synced new product to DB:", name);
    } catch (err) {
      console.error("❌ Sync failed:", err);
    }
  });

  return () => {
    contract.removeAllListeners("ProductListed");
  };
}, []);
