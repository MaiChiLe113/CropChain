/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Balance.js
 * - Description: balance tab for wallet page
 */
import React from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  useTheme,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import { BarChart } from "@mui/x-charts";

// ─────────────────────────────
// Stat card for summary
const StatCard = ({ title, amount, change, isPositive }) => (
  <Paper elevation={3} sx={{ borderRadius: 3, p: 2, height: "100%" }}>
    <Grid container spacing={2} alignItems="center">
      <Grid item xs={8}>
        <Typography
          variant="body2"
          sx={{
            mb: 2,
            color: "#295331",
            fontWeight: "bold",
            fontFamily: "Gabarito",
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="h3"
          fontWeight="bold"
          color="primary"
          sx={{ mb: 2, fontFamily: "Gabarito" }}
        >
          {amount}
        </Typography>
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

// ─────────────────────────────
// Financial Summary section
const FinanceSummary = () => (
  <Box sx={{ flexGrow: 1 }}>
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12} md={6}>
        <StatCard title="Balance" amount="ETH 915" change="12.5" isPositive />
      </Grid>
      <Grid item xs={12} sm={12} md={6}>
        <StatCard title="Incomes" amount="ETH 1200" change="27" isPositive />
      </Grid>
      <Grid item xs={12} sm={12} md={6}>
        <StatCard
          title="Expenses"
          amount="ETH 285"
          change="23.75"
          isPositive={false}
        />
      </Grid>
    </Grid>
  </Box>
);

// ─────────────────────────────
// Main Balance Component
export default function Balance() {
  const theme = useTheme();
  const colorPalette = [
    (theme.vars || theme).palette.primary.dark,
    (theme.vars || theme).palette.primary.main,
    (theme.vars || theme).palette.primary.light,
  ];

  return (
    <>
      {/* Summary Section */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant="h3"
          sx={{
            mb: 2,
            color: "#295331",
            fontWeight: "bold",
            fontFamily: "Gabarito",
          }}
        >
          Your Financial Overview
        </Typography>
        <FinanceSummary />
      </Box>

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
