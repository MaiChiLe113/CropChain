/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Winmart.js
 * - Description: sample page when visitting a shop through market
 */
// Import react and MUI components
import { useState } from "react";
import { useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { useEffect } from "react";
import axios from "axios";

// Import product data and components for displaying products

import useSearch from "../../Elements/UseSearch/UseSearch";
import SearchBarWithFilter from "../../Elements/SearchBar/SearchBar";
import CardGrid from "../ProductLayout/ProductRow";

import BackButton from "../../Elements/BackButton/BackButton";

// Styled image for brand logo, neat and small, height fixed at 80px
const Img = styled("img")({
  width: "auto",
  height: 80,
  objectFit: "cover",
  margin: "left",
  marginRight: 10,
});

export default function Shop() {
  const { name } = useParams(); // Get the brand name from URL parameters
    // State to hold current product type selection; default to "all"
  const [selection, setSelection] = useState("all");

  // State for search input, initially empty
  const [search, setSearch] = useState("");

  const [brand, setBrand] = useState();
  // Find the brand info by id from BrandData
  // const brand = BrandData.find(
  //   (b) => b.name.toLowerCase() === decodeURIComponent(name).toLowerCase()
  // );
  useEffect(() => {
    const FetchBrand = async () => {
      try{
        const res = await axios.get(
          `http://localhost:8000/api/brands/${name}`
        );
        setBrand(res.data)
      } catch (err) {
        console.error("error betching brand: ", err)
      }
    };
    FetchBrand()
  }, [name])


  const {
    products,
    filteredProducts,
    loading,
    resultCount,
    handleSearch,
  } = useSearch({ brandName: name, type: selection });





  if (!brand) {
    return <div>Loading...</div>;
  }
  
console.log("Fetched products:", products);


  return (
    <Box sx={{ padding: 2 }}>
      {/* Back button for user navigation */}
      <BackButton />

      {/* Brand info section with logo and brand name */}
      <Box sx={{ display: "flex", alignItems: "Center", gap: 2, padding: 2 }}>
        <Img src={brand.img} />
        <Typography variant="h4" fontSize={40}>
          {brand.name}
        </Typography>
      </Box>

      {/* Search input and filter selection placed side by side */}
      <SearchBarWithFilter
        search={search}
        setSearch={setSearch}
        selection={selection}
        setSelection={setSelection}
        onSearch={()=>handleSearch(search)}
      />

      {/* Display the filtered product cards in a grid */}
      <CardGrid
        data={filteredProducts}
        start={0}
        end={filteredProducts.length}
        path="/buy/"
        label="View Details"
      />
    </Box>
  );
}
