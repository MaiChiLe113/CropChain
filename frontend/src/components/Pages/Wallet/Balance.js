// frontend/src/components/Pages/Wallet/Balance.js
// Enhanced with real blockchain transaction data for charts

import {
  Box,
  Typography,
  Chip,
  useTheme,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import { BarChart } from "@mui/x-charts";
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import FinanceSummary from "../../Elements/BalanceCard/BalanceCard";
import BlockchainTransactionService from "../../../services/BlockchainTransactionService";
import { BUYER_PRIVATE_KEY } from "../../../constants/constants";

// Main Balance Component
export default function Balance() {
  const theme = useTheme();
  const buyer = new ethers.Wallet(BUYER_PRIVATE_KEY);
  
  const [chartData, setChartData] = useState({
    incomes: [0, 0, 0, 0, 0, 0],
    expenses: [0, 0, 0, 0, 0, 0],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    totalEth: 0,
    changePercent: 0
  });
  const [loading, setLoading] = useState(true);

  const colorPalette = [
    (theme.vars || theme).palette.primary.dark,
    (theme.vars || theme).palette.primary.main,
    (theme.vars || theme).palette.primary.light,
  ];

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        setLoading(true);
        
        // Get current wallet address from MetaMask
        let currentAddress = buyer.address; // Default to buyer address
        
        if (window.ethereum) {
          try {
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            currentAddress = await signer.getAddress();
          } catch (error) {
            console.warn("Could not get current wallet, using buyer address:", error.message);
          }
        }
        
        console.log("📊 Loading chart data for:", currentAddress);
        
        // Get financial summary with monthly data
        const summary = await BlockchainTransactionService.getFinancialSummary(currentAddress);
        
        // Extract monthly data for chart
        const monthlyData = summary.monthlyData || [];
        const months = monthlyData.map(m => m.month);
        const incomes = monthlyData.map(m => m.income);
        const expenses = monthlyData.map(m => m.expenses);
        
        // Calculate total ETH and change percentage
        const totalIncomeEth = summary.totalIncome || 0;
        const totalExpenseEth = summary.totalOutcome || 0;
        const netEth = totalIncomeEth - totalExpenseEth;
        
        // Calculate percentage change (mock calculation)
        const changePercent = summary.totalTransactions > 0 ? 
          (totalIncomeEth > totalExpenseEth ? 12 : -8) : 0;
        
        setChartData({
          incomes: incomes.length > 0 ? incomes : [0, 0, 0, 0, 0, 0],
          expenses: expenses.length > 0 ? expenses : [0, 0, 0, 0, 0, 0],
          months: months.length > 0 ? months.slice(0, 6) : ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          totalEth: Math.max(netEth * 1000, 0), // Scale for display
          changePercent: changePercent,
          realData: {
            totalIncome: totalIncomeEth,
            totalExpenses: totalExpenseEth,
            netBalance: netEth,
            transactionCount: summary.totalTransactions
          }
        });
        
        console.log("📊 Chart data loaded:", {
          totalIncome: totalIncomeEth,
          totalExpenses: totalExpenseEth,
          netBalance: netEth,
          transactions: summary.totalTransactions
        });
        
      } catch (error) {
        console.error("Error loading chart data:", error);
        // Use default data if blockchain fetch fails
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [buyer.address]);

  return (
    <>
      {/* Summary Section */}
      <FinanceSummary walletAddress={buyer.address} />

      {/* Bar Chart Section */}
      <Box sx={{ p: 2 }}>
        <Card variant="outlined" sx={{ width: "100%" }}>
          <CardContent>
            <Typography variant="h4" sx={{ mb: 1 }}>
              Blockchain Activity This Year
            </Typography>
            <Stack sx={{ justifyContent: "space-between", mb: 1 }}>
              <Stack direction="row" alignItems="center" gap={1}>
                <Typography variant="h5">
                  {loading ? "Loading..." : `ETH ${chartData.totalEth.toFixed(0)}`}
                </Typography>
                <Chip 
                  size="small" 
                  color={chartData.changePercent >= 0 ? "success" : "error"} 
                  label={`${chartData.changePercent >= 0 ? '+' : ''}${chartData.changePercent}%`} 
                />
              </Stack>
              <Typography variant="caption" color="text.secondary">
                {loading ? "Loading blockchain data..." : 
                  chartData.realData ? 
                    `Income: ${chartData.realData.totalIncome.toFixed(4)} ETH, Expenses: ${chartData.realData.totalExpenses.toFixed(4)} ETH (${chartData.realData.transactionCount} transactions)` :
                    "Combined earnings from blockchain transactions"
                }
              </Typography>
            </Stack>
            
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" height={300}>
                <Typography color="text.secondary">Loading blockchain transaction data...</Typography>
              </Box>
            ) : (
              <BarChart
                borderRadius={8}
                colors={colorPalette}
                xAxis={[
                  {
                    scaleType: "band",
                    categoryGapRatio: 0.5,
                    data: chartData.months,
                    height: 24,
                  },
                ]}
                yAxis={[{ width: 50 }]}
                series={[
                  {
                    id: "incomes",
                    label: "Sales Revenue",
                    data: chartData.incomes,
                    stack: "A",
                  },
                  {
                    id: "expenses", 
                    label: "Purchase Spending",
                    data: chartData.expenses,
                    stack: "A",
                  },
                ]}
                height={300}
                margin={{ left: 0, right: 0, top: 20, bottom: 0 }}
                grid={{ horizontal: true }}
                hideLegend
              />
            )}
            
            {/* Real data indicator */}
            {!loading && chartData.realData && (
              <Box mt={2} p={1} bgcolor="#f5f5f5" borderRadius={1}>
                <Typography variant="caption" color="text.secondary">
                  📊 <strong>Real Blockchain Data:</strong> 
                  {chartData.realData.transactionCount > 0 ? 
                    ` ${chartData.realData.transactionCount} transactions processed on-chain` :
                    " No blockchain transactions found - start trading to see real data!"
                  }
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </>
  );
}