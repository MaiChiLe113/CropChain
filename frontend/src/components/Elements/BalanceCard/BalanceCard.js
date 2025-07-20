import React, { useEffect, useState } from "react";
import { Grid, Paper, Typography, Chip, Box } from "@mui/material";
import { ethers } from "ethers";
import BlockchainTransactionService from "../../../services/BlockchainTransactionService";

const StatCard = ({ title, amount, change, isPositive, subtitle }) => (
  <Paper elevation={3} sx={{ borderRadius: 3, p: 2, height: "100%" }}>
    <Grid container spacing={2} alignItems="center">
      <Grid item xs={8}>
        <Typography 
          variant="body2" 
          sx={{ mb: 2, color: "#295331", fontWeight: "bold", fontFamily: "Gabarito" }}
        >
          {title}
        </Typography>
        <Typography 
          variant="h3" 
          fontWeight="bold" 
          color="primary" 
          sx={{ mb: 1, fontFamily: "Gabarito" }}
        >
          {amount}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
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
  const [financialData, setFinancialData] = useState({
    totalIncome: 0,
    totalOutcome: 0,
    netBalance: 0,
    transactionCount: 0,
    salesCount: 0,
    purchaseCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFinancialData = async () => {
      if (!walletAddress) return;
      
      try {
        setLoading(true);
        
        // Get current wallet balance
        const balanceData = await BlockchainTransactionService.getWalletBalance(walletAddress);
        setBalance(balanceData.formatted);
        
        // Get financial summary from blockchain transactions
        const summary = await BlockchainTransactionService.getFinancialSummary(walletAddress);
        
        setFinancialData({
          totalIncome: summary.totalIncome,
          totalOutcome: summary.totalOutcome,
          netBalance: summary.netBalance,
          transactionCount: summary.totalTransactions,
          salesCount: summary.typeBreakdown.sales,
          purchaseCount: summary.typeBreakdown.purchases,
          listingCount: summary.typeBreakdown.listings
        });
        
        console.log("💰 Financial summary loaded:", summary);
        
      } catch (err) {
        console.error("Error fetching financial data:", err);
        setBalance("ETH 0");
      } finally {
        setLoading(false);
      }
    };

    fetchFinancialData();
  }, [walletAddress]);

  // Calculate percentage changes (mock calculation since we don't have historical data)
  const calculateChange = (value, type) => {
    // For demo purposes, calculate based on transaction activity
    if (financialData.transactionCount === 0) return 0;
    
    switch (type) {
      case 'balance':
        return financialData.netBalance > 0 ? 12.5 : -5.2;
      case 'income':
        return financialData.salesCount > 0 ? 27 : 0;
      case 'expenses':
        return financialData.purchaseCount > 0 ? 23.75 : 0;
      default:
        return 0;
    }
  };

  if (loading) {
    return (
      <Box p={2}>
        <Typography variant="h3" sx={{ mb: 2, color: "#295331", fontWeight: "bold", fontFamily: "Gabarito" }}>
          Loading Financial Overview...
        </Typography>
      </Box>
    );
  }

  return (
    <Box p={2}>
      <Typography variant="h3" sx={{ mb: 2, color: "#295331", fontWeight: "bold", fontFamily: "Gabarito" }}>
        Your Blockchain Financial Overview
      </Typography>
      
      <Grid container spacing={2}>
        {/* Current Balance */}
        <Grid item xs={12} sm={6}>
          <StatCard 
            title="Current Balance" 
            amount={balance} 
            change={calculateChange(financialData.netBalance, 'balance').toFixed(1)}
            isPositive={financialData.netBalance >= 0}
            subtitle={`Net: ${financialData.netBalance >= 0 ? '+' : ''}${financialData.netBalance.toFixed(6)} ETH`}
          />
        </Grid>
        
        {/* Total Income (from sales) */}
        <Grid item xs={12} sm={6}>
          <StatCard 
            title="Sales Revenue" 
            amount={`ETH ${financialData.totalIncome.toFixed(4)}`} 
            change={calculateChange(financialData.totalIncome, 'income').toFixed(0)}
            isPositive={true}
            subtitle={`${financialData.salesCount} completed sales`}
          />
        </Grid>
        
        {/* Total Expenses (from purchases) */}
        <Grid item xs={12} sm={6}>
          <StatCard 
            title="Purchase Spending" 
            amount={`ETH ${financialData.totalOutcome.toFixed(4)}`} 
            change={calculateChange(financialData.totalOutcome, 'expenses').toFixed(1)}
            isPositive={false}
            subtitle={`${financialData.purchaseCount} purchases made`}
          />
        </Grid>
        
        {/* Transaction Activity */}
        <Grid item xs={12} sm={6}>
          <StatCard 
            title="Total Activity" 
            amount={`${financialData.transactionCount} txns`} 
            change={financialData.transactionCount > 0 ? "100" : "0"}
            isPositive={true}
            subtitle={`${financialData.listingCount || 0} products listed`}
          />
        </Grid>
      </Grid>
      
      {/* Additional blockchain info */}
      {financialData.transactionCount > 0 && (
        <Box mt={2} p={2} bgcolor="#e3f2fd" borderRadius={2}>
          <Typography variant="body2" color="info.main" fontWeight="bold">
            📊 Blockchain Activity Summary
          </Typography>
          <Typography variant="body2" color="info.main">
            • Sales: {financialData.salesCount} transactions (+{financialData.totalIncome.toFixed(6)} ETH)
          </Typography>
          <Typography variant="body2" color="info.main">
            • Purchases: {financialData.purchaseCount} transactions (-{financialData.totalOutcome.toFixed(6)} ETH)
          </Typography>
          <Typography variant="body2" color="info.main">
            • Net Position: {financialData.netBalance >= 0 ? 'Profitable' : 'Net Spending'} ({financialData.netBalance >= 0 ? '+' : ''}{financialData.netBalance.toFixed(6)} ETH)
          </Typography>
        </Box>
      )}
    </Box>
  );
}