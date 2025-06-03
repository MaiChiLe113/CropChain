import React, { useState } from "react";
import Box from "@mui/material/Box";
import ProductsData from "../../../Data/ProductData";
import Filter from "../Filter/Filter";
import CardGrid from "../ProductLayout/ProductRow";
import Button from "@mui/material/Button";
import { Grid } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import BrandData from "../../../Data/BrandData";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const Img = styled("img")({
  width: "auto",
  height: 80,
  objectFit: "cover",
  margin: "left",
  marginRight: 10,
});

export default function Winmart({id = 1}) {
  const brand = BrandData.find((b) => b.id === id);
  const [selection, setSelection] = useState("all");
  const [search, setSearch] = useState(""); 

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

  return (
    <Box sx={{ padding: 2 }}>
      <Box sx={{ display: "flex", alignItems: "Center", gap: 2, padding: 2 }}>
        <Img src={brand.image} />
        <Typography variant="h4" fontSize={40}>
          {brand.name}
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "auto",
          marginBottom: 2,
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
        <Filter selection={selection} setSelection={setSelection} />
      </Box>
      <CardGrid data={filteredData} />
    </Box>
  );
}
