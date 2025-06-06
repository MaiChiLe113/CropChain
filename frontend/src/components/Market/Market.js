import { useNavigate } from "react-router-dom";
import { Button, Box, Typography } from "@mui/material";
import ProductsData from "../../Data/ProductData.js";
import BrandCard from "./Brand Card/BrandCard.js";
import CardGrid from "./ProductLayout/ProductRow.js";
import BrandData from "../../Data/BrandData.js";
import TextField from "@mui/material/TextField";
import React, { useState } from "react"; 

export default function Market({ user }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate(); 

  // Filter products by title
  const filteredProducts = ProductsData.filter((item) =>
    (item.title?.toLowerCase() || "").includes(search.toLowerCase())
  );

  return (
    <Box sx={{ padding: 2 }}>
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
        <Box sx={{ flexGrow: 1 }}>
          <TextField
            placeholder="Search for products, shops"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>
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
      <Typography variant={"h4"} fontSize={40} fontWeight={600} marginLeft={2}>
        Welcome back!
      </Typography>
      <Typography variant={"h6"} fontSize={25} marginLeft={2}>
        Let’s go shopping
      </Typography>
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
