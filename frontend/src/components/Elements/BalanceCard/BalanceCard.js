// src/components/Elements/BalanceCard/BalanceCard.js
import React, { useEffect, useState } from "react";
import { Grid, Paper, Typography, Chip, Box } from "@mui/material";
import { ethers } from "ethers";
import { TRADE_CONTRACT_ADDRESS, TRADE_CONTRACT_ABI, RPC_URL } from "../../../constants/constants";

const StatCard = ({ title, amount, change, isPositive }) => (
  <Paper elevation={3} sx={{ borderRadius: 3, p: 2, height: "100%" }}>
    <Grid container spacing={2} alignItems="center">
      <Grid item xs={8}>
        <Typography variant="body2" sx={{ mb: 2, color: "#295331", fontWeight: "bold", fontFamily: "Gabarito" }}>{title}</Typography>
        <Typography variant="h3" fontWeight="bold" color="primary" sx={{ mb: 2, fontFamily: "Gabarito" }}>{amount}</Typography>
      </Grid>
      <Grid item xs={4} textAlign="right">
        <Chip
          label={`${isPositive ? "↑" : "↓"} ${change}%`}
          sx={{
            backgroundColor: isPositive ? "#E6F4EA" : "#FDECEA",
            color: isPositive ? "#1A7F37" : "#D32F2F",
            fontWeight: 500,
            fontSize: "0.85rem",
          }}
        />
      </Grid>
    </Grid>
  </Paper>
);

export default function FinanceSummary({ walletAddress }) {
  const [balance, setBalance] = useState("...");

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const rawBalance = await provider.getBalance(walletAddress);
        setBalance(`ETH ${ethers.formatEther(rawBalance).slice(0, 8)}`);
      } catch (err) {
        console.error("Error fetching balance:", err);
        setBalance("ETH 0");
      }
    };
    if (walletAddress) fetchBalance();
  }, [walletAddress]);

  return (
    <Box p={2}>
        <Typography variant="h3" sx={{ mb: 2, color: "#295331", fontWeight: "bold", fontFamily: "Gabarito" }}>
          Your Financial Overview
        </Typography>
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        <StatCard title="Balance" amount={balance} change="12.5" isPositive />
      </Grid>
      <Grid item xs={12} sm={6}>
        <StatCard title="Incomes" amount="ETH 1200" change="27" isPositive />
      </Grid>
      <Grid item xs={12} sm={6}>
        <StatCard title="Expenses" amount="ETH 285" change="23.75" isPositive={false} />
      </Grid>
    </Grid>
    </Box>
  );
}
