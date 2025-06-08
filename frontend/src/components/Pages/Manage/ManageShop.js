/**
 * - Author: Tran Minh Hai, Le Mai Chi
 * - Student ID:105550542
 * - File: ManageShop.js
 * - Description: the manage page for business
 */
import React, { useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  TimeScale,
  Tooltip,
  Title,
  Legend,
} from "chart.js";
import "chartjs-adapter-date-fns";
import { Line } from "react-chartjs-2";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

import ProductsData from "../../../Data/ProductData";
import BrandData from "../../../Data/BrandData";
import Filter from "../../Market/Filter/Filter";
import CardGrid from "../../Market/ProductLayout/ProductRow";
import { data1, data2, data3 } from "../../../Data/ManageData";

// Register Chart.js components
ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  TimeScale,
  Tooltip,
  Title,
  Legend
);

// Styled component for brand image
const Img = styled("img")({
  width: "auto",
  height: 70,
  objectFit: "cover",
  marginRight: 10,
});

export default function ManageShop({ id = 1 }) {
  const Navigate = useNavigate();
  const brand = BrandData.find((b) => b.id === id);

  const [selection, setSelection] = useState("all");
  const [search, setSearch] = useState("");
  const [currentData, setCurrentData] = useState(data1);

  const filteredData = ProductsData.filter((item) => {
    const matchesSelection =
      selection === "all"
        ? item.id >= 0 && item.id <= 10
        : item.type === selection && item.id >= 0 && item.id <= 10;

    const matchesSearch =
      (item.title?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (item.shop?.toLowerCase() || "").includes(search.toLowerCase());

    return matchesSelection && (search === "" || matchesSearch);
  });

  // Format data for Chart.js
  const chartData = {
    datasets: [
      {
        label: "ETH",
        data: currentData.map((d) => ({
          x: d.ser1,
          y: d.ser2,
        })),
        borderColor: "steelblue",
        backgroundColor: "rgba(70,130,180,0.3)",
        fill: true,
        tension: 0.3,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `Ξ${context.parsed.y}`,
        },
      },
    },
    scales: {
      x: {
        type: "time",
        time: {
          tooltipFormat: "PPpp",
          unit: "day",
        },
        title: {
          display: true,
          text: "Time",
        },
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "ETH",
        },
      },
    },
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Box
        padding={2}
        gap={2}
        justifyContent={"space-between"}
        display={"flex"}
        flexDirection={{ xs: "column", md: "row" }}
      >
        <Typography variant="h4" sx={{ fontSize: 50 }}>
          Manage Your Shop
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Img src={brand.image} />
          <Typography variant="h4" fontSize={40}>
            {brand.name}
          </Typography>
        </Box>
      </Box>

      <Divider />

      <Box sx={{ display: "flex", alignItems: "center", gap: 2, padding: 2 }}>
        <Typography variant="h1" fontFamily={"Gabarito"}>
          Your Sales
        </Typography>
      </Box>

      <Box sx={{ p: 2 }}>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={4}>
            <Button fullWidth variant="contained" onClick={() => setCurrentData(data1)}>
              Today
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button fullWidth variant="contained" onClick={() => setCurrentData(data2)}>
              This Week
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button fullWidth variant="contained" onClick={() => setCurrentData(data3)}>
              This Month
            </Button>
          </Grid>
        </Grid>

        <Box sx={{ width: "100%", height: 400 }}>
          <Line data={chartData} options={chartOptions} />
        </Box>
      </Box>

      <Divider />

      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, padding: 2 }}>
          <Typography variant="h1" fontFamily={"Gabarito"}>
            Your Products
          </Typography>
          <Button sx={{ width: "150px" }} onClick={() => Navigate("/product-form")}>
            Add Product
          </Button>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "auto",
            marginBottom: 2,
            gap: 2,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <TextField
              placeholder="Search for products, shops"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Box>

          <Filter selection={selection} setSelection={setSelection} />
        </Box>

        <CardGrid data={filteredData} path="/product-form/" label="Edit" />
      </Box>
    </Box>
  );
}
