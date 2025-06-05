import React, { useState } from "react";
import Box from "@mui/material/Box";
import ProductsData from "../../Data/ProductData";
import Filter from "../Market/Filter/Filter";
import CardGrid from "../Market/ProductLayout/ProductRow";
import Button from "@mui/material/Button";
import { Grid } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import BrandData from "../../Data/BrandData";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";


// Styled image for brand logo, neat and small, height fixed at 80px
const Img = styled("img")({
  width: "auto",
  height: 80,
  objectFit: "cover",
  margin: "left",
  marginRight: 10,
});

export default function ManageShop({ id = 1 }) {

   const Navigate = useNavigate();
  // Find the brand info by id from BrandData
  const brand = BrandData.find((b) => b.id === id);

  // State to hold current product type selection; default to "all"
  const [selection, setSelection] = useState("all");

  // State for search input, initially empty
  const [search, setSearch] = useState("");

  // Filter products based on selection and search query
  const filteredData = ProductsData.filter((item) => {
    // Check if product matches the current selection
    const matchesSelection =
      selection === "all"
        ? item.id >= 0 && item.id <= 10
        : item.type === selection && item.id >= 0 && item.id <= 10;

    // Check if product title or shop name includes search text (case-insensitive)
    const matchesSearch =
      (item.title?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (item.shop?.toLowerCase() || "").includes(search.toLowerCase());

    // Return true only if both conditions satisfy
    return matchesSelection && (search === "" || matchesSearch);
  });

  return (
    <Box sx={{ padding: 2 }}>
      {/* Back button for user navigation */}
      <Button variant="text" sx={{ width: "auto" }} onClick={() => Navigate(-1)}>
        &lt; Back
      </Button>

      <Typography variant="h1" sx={{textAlign:'center', fontSize:'80px'}}>Manage Your Shop!</Typography>

      {/* Brand info section with logo and brand name */}
      <Box sx={{ display: "flex", alignItems: "Center", gap: 2, padding: 2 }}>
        <Img src={brand.image} />
        <Typography variant="h4" fontSize={40}>
          {brand.name}
        </Typography>
      </Box>
      <Box sx={{ display: "flex", alignItems: "Center", gap: 2, padding: 2 }}>
         <Typography variant="h1" fontFamily={"Gabarito"}>Your Sales</Typography>
      </Box>
      

      <Box>

         <Box sx={{ display: "flex", alignItems: "Center", gap: 2, padding: 2 }}>
            <Typography variant="h1" fontFamily={"gabarito"}>Your Products</Typography>
            <Button 
              sx={{ width: '150px' }}
              onClick={() => Navigate('/product-form')} 
            >
              Add Product
            </Button>

         </Box>
         {/* Search input and filter selection placed side by side */}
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
             {/* Search field to filter products by name or shop */}
             <TextField
               placeholder="Search for products, shops"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
           </Box>

           {/* Filter component to choose product type */}
           <Filter selection={selection} setSelection={setSelection} />
         </Box>

         {/* Display the filtered product cards in a grid */}
         <CardGrid data={filteredData} path="/product-form/" label="Edit"/>
      </Box>
    </Box>
  );
}
