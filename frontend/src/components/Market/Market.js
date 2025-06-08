/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Market.js
 * - Description: the market page
 */
import { useNavigate } from "react-router-dom"; // Navigation hook for routing
import { Button, Box, Typography } from "@mui/material"; // UI components
import ProductsData from "../../Data/ProductData.js"; // Product dataset
import BrandCard from "./Brand Card/BrandCard.js"; // Component for displaying brand details
import CardGrid from "./ProductLayout/ProductRow.js"; // Grid layout for products
import BrandData from "../../Data/BrandData.js"; // Brand dataset
import TextField from "@mui/material/TextField"; // Input field for search
import React, { useState } from "react"; // React state management

export default function Market({ user }) {
  const [search, setSearch] = useState(""); // State to track search input
  const navigate = useNavigate(); // Hook for navigating between pages

  // Filters product list based on search input
  const filteredProducts = ProductsData.filter((item) =>
    (item.title?.toLowerCase() || "").includes(search.toLowerCase())
  );

  return (
    <Box sx={{ padding: 2 }}>
      {/* Search bar and wallet connection button */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          width: "auto",
          marginBottom: 4,
          gap: 2,
        }}
      >
        {/* Search input */}
        <Box sx={{ flexGrow: 1 }}>
          <TextField
            placeholder="Search for products, shops"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>
        {/* Connect Wallet button */}
        <Button
          onClick={() => navigate(user ? "/wallet" : "/login")}
          sx={{
            width: "auto",
            height: 56,
            borderRadius: 50,
            boxShadow: "0 10px 20px rgba(22, 27, 23, 0.25)",
          }}
        >
          + Connect Wallet
        </Button>
      </Box>

      {/* Welcome message */}
      <Typography variant="h4" fontSize={40} fontWeight={600} marginLeft={2}>
        Welcome back!
      </Typography>
      <Typography variant="h6" fontSize={25} marginLeft={2}>
        Let’s go shopping
      </Typography>

      {/* Display brand sections with product grids */}
      <BrandCard data={BrandData} id={1} />
      <CardGrid data={filteredProducts} start={0} end={6} />
      <BrandCard data={BrandData} id={2} />
      <CardGrid data={filteredProducts} start={10} end={16} />
      <BrandCard data={BrandData} id={3} />
      <CardGrid data={filteredProducts} start={20} end={26} />
      <BrandCard data={BrandData} id={4} />
      <CardGrid data={filteredProducts} start={30} end={36} />
    </Box>
  );
}