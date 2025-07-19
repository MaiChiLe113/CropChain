/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Balance.js
 * - Description: balance tab for wallet page
 */

// Import react and MUI components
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
import FinanceSummary from "../../Elements/BalanceCard/BalanceCard";

import { BUYER_PRIVATE_KEY } from "../../../constants/constants";
import { ethers } from "ethers";

// Main Balance Component
export default function Balance() {
  const theme = useTheme();
  const buyer = new ethers.Wallet(BUYER_PRIVATE_KEY);

  const colorPalette = [
    (theme.vars || theme).palette.primary.dark,
    (theme.vars || theme).palette.primary.main,
    (theme.vars || theme).palette.primary.light,
  ];

  return (
    <>
      {/* Summary Section */}
        <FinanceSummary walletAddress={buyer.address} />

      {/* Bar Chart Section */}
      <Box sx={{ p: 2 }}>
        <Card variant="outlined" sx={{ width: "100%" }}>
          <CardContent>
            <Typography variant="h4" sx={{ mb: 1 }}>
              Total Money in This Year
            </Typography>
            <Stack sx={{ justifyContent: "space-between", mb: 1 }}>
              <Stack direction="row" alignItems="center" gap={1}>
                <Typography variant="h5">ETH 915</Typography>
                <Chip size="small" color="success" label="+12%" />
              </Stack>
              <Typography variant="caption" color="text.secondary">
                Combined earnings from Jan to Jun
              </Typography>
            </Stack>
            <BarChart
              borderRadius={8}
              colors={colorPalette}
              xAxis={[
                {
                  scaleType: "band",
                  categoryGapRatio: 0.5,
                  data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                  height: 24,
                },
              ]}
              yAxis={[{ width: 50 }]}
              series={[
                {
                  id: "incomes",
                  label: "Incomes",
                  data: [1200, 1300, 1100, 1400, 1150, 1130],
                  stack: "A",
                },
                {
                  id: "expenses",
                  label: "Expenses",
                  data: [300, 450, 400, 390, 380, 410],
                  stack: "A",
                },
              ]}
              height={300}
              margin={{ left: 0, right: 0, top: 20, bottom: 0 }}
              grid={{ horizontal: true }}
              hideLegend
            />
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
