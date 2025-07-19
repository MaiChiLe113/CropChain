/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Market.js
 * - Description: the market page
 */


// Import react and MUI
import { useNavigate } from "react-router-dom";
import { Button, Box, Typography} from "@mui/material";
import { useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import SearchBarWithFilter from "../Elements/SearchBar/SearchBar.js";
import useSearch from "../Elements/UseSearch/UseSearch.js";

// Import product data and components for displaying products and brands
//import ProductsData from "../../Data/ProductData.js";
import BrandCard from "./Brand Card/BrandCard.js";
import CardGrid from "./ProductLayout/ProductRow.js";
//import BrandData from "../../Data/BrandData.js";

export default function Market({ user }) {
  const [search, setSearch] = useState(""); // State to track search input
  const navigate = useNavigate(); // Hook for navigating between pages

  
 

  // State to hold current product type selection; default to "all"
  const [selection, setSelection] = useState("all");

  
  const {
    brands,
    products,
    filteredProducts,
    resultCount,
    searchPerformed,
    handleSearch,
  } = useSearch({type: selection}); // no brandId = global search


  //group producst by brands
  const getProductsByBrand = (brandId) => 
    filteredProducts
      .filter(p => p.supermarket_id === brandId)
      .slice(0, 6);
  

  return (
    <Box sx={{ padding: 2 }}>
      {/* Search bar and wallet connection button */}
      
      <SearchBarWithFilter
        search={search}
        setSearch={setSearch}
        selection={selection}
        setSelection={setSelection}
        onSearch={()=>handleSearch(search)}
      />


      {/* Welcome message */}
      <Typography variant="h4" fontSize={40} fontWeight={600} marginLeft={2}>
        Welcome back!
      </Typography>
      <Typography variant="h6" fontSize={25} marginLeft={2}>
        Let's go shopping
      </Typography>

      {searchPerformed && resultCount ==0 ? (
        <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
          <Typography variant="h4">No results found. Please try another keyword!</Typography>
        </Box>
        
      ) : (
        <>
          {searchPerformed && resultCount !== null && (
            <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
              <Typography variant="h4">
                {resultCount} result{resultCount !== 1 && 's'} found!
              </Typography>
            </Box>
          )}
          {
            brands.map((brand) => (
            <Box>
                <Box key={brand.id}>
                  <BrandCard data={brand} />
                  <CardGrid data={getProductsByBrand(brand.id)} />
                </Box>
            </Box>
            ))
          }
        </>
  
      )}
    </Box>
  );
}
