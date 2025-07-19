import React, { useState, useMemo } from "react";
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
import Grid from "@mui/material/Grid";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

import ProductsData from "../../../Data/ProductData";
import BrandData from "../../../Data/BrandData";
//import Filter from "../../Market/Filter/Filter";
import SearchBarWithFilter from "../../Elements/SearchBar/SearchBar";
import useSearch from "../../Elements/UseSearch/UseSearch";
import CardGrid from "../../Market/ProductLayout/ProductRow";
import { data1, data2, data3 } from "../../../Data/ManageData";
import FinanceSummary from "../../Elements/BalanceCard/BalanceCard";

import { SELLER_PRIVATE_KEY } from "../../../constants/constants";
import { ethers } from "ethers";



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

const Img = styled("img")({
  width: "auto",
  height: 70,
  objectFit: "cover",
  marginRight: 10,
});

export default function ManageShop({ id = 1 }) {
  const Navigate = useNavigate();
  const brand = useMemo(() => BrandData.find((b) => b.id === id), [id]);

  const [selection, setSelection] = useState("all");
  const [search, setSearch] = useState("");
  const [currentData, setCurrentData] = useState(data1);

  const seller = new ethers.Wallet(SELLER_PRIVATE_KEY);

    const {
      brands,
      products,
      filteredProducts,
      resultCount,
      searchPerformed,
      handleSearch,
    } = useSearch(); // no brandId = global search
  // const filteredData = useMemo(() => ProductsData.filter((item) => {
  //   const matchesSelection = selection === "all"
  //     ? item.id >= 0 && item.id <= 10
  //     : item.type === selection && item.id >= 0 && item.id <= 10;

  //   const matchesSearch = search === "" ||
  //     (item.title?.toLowerCase() || "").includes(search.toLowerCase()) ||
  //     (item.shop?.toLowerCase() || "").includes(search.toLowerCase());

  //   return matchesSelection && matchesSearch;
  // }), [selection, search]);

  const chartData = {
    datasets: [
      {
        label: "ETH",
        data: currentData.map((d) => ({ x: d.ser1, y: d.ser2 })),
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
      x: { type: "time", time: { unit: "day" }, title: { display: true, text: "Time" } },
      y: { beginAtZero: true, title: { display: true, text: "ETH" } },
    },
  };
  return (
    <>
    <Box sx={{ padding: 2 }}>
      <Box display="flex" justifyContent="space-between" flexDirection={{ xs: "column", md: "row" }} gap={2} p={2}>
        <Typography variant="h4" sx={{ fontSize: 50 }}>Manage Your Shop</Typography>
        <Box display="flex" alignItems="center" gap={2}>
          <Img src={brand?.image} />
          <Typography variant="h4" fontSize={40}>{brand?.name}</Typography>
        </Box>
      </Box>

      <FinanceSummary walletAddress={seller.address} />

      <Divider />

      <Box p={2}>
        <Typography variant="h4" fontFamily="Gabarito" mb={2}>Your Sales</Typography>
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} sm={4}><Button fullWidth variant="contained" onClick={() => setCurrentData(data1)}>Today</Button></Grid>
          <Grid item xs={12} sm={4}><Button fullWidth variant="contained" onClick={() => setCurrentData(data2)}>This Week</Button></Grid>
          <Grid item xs={12} sm={4}><Button fullWidth variant="contained" onClick={() => setCurrentData(data3)}>This Month</Button></Grid>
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

              <SearchBarWithFilter
                search={search}
                setSearch={setSearch}
                selection={selection}
                setSelection={setSelection}
                onSearch={()=>handleSearch(search)}
              />

        <CardGrid data={filteredProducts} path="/product-form/" label="Edit" />
      </Box>
    </Box>
    </>
  );
}