/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Market.js
 * - Description: the market page
 */

//
import axios from "axios";
// Import react and MUI
import { useNavigate } from "react-router-dom";
import { Button, Box, Typography, FormControl } from "@mui/material";
import { useEffect, useState } from "react";
import TextField from "@mui/material/TextField";

// Import product data and components for displaying products and brands
//import ProductsData from "../../Data/ProductData.js";
import BrandCard from "./Brand Card/BrandCard.js";
import CardGrid from "./ProductLayout/ProductRow.js";
//import BrandData from "../../Data/BrandData.js";

export default function Market({ user }) {
  const [search, setSearch] = useState(""); // State to track search input
  const navigate = useNavigate(); // Hook for navigating between pages

  
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);

  const [filteredProducts, setFilteredProducts] = useState([]);

  //const [noResults, setNoResults] = useState(false);

  const [resultCount, setResultCount] = useState(null);

  const [searchPerformed, setSearchPerformed] = useState(false);


  //Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [brandsRes, productsRes] = await Promise.all([
          axios.get("http://localhost:8000/api/brands"),
          axios.get("http://localhost:8000/api/products"),
        ]);

        setBrands(brandsRes.data);
        setProducts(productsRes.data);
        setFilteredProducts(productsRes.data)

      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };
    fetchData();
  }, []);

  const handleSearch = async() => {
    if (search.trim()=== "") {
      setFilteredProducts(products);
      return;
    }

    try {
      const response = await axios.get("http://localhost:8000/api/search", {
        params:{query: search},
      });

      const result = response.data;
      const totalCount = result.products.length + result.brands.length

      setBrands(result.brands)
      setFilteredProducts(result.products)
      setResultCount(totalCount)
      //setNoResults(totalCount === 0)
      setSearchPerformed(true)

    } catch (err){
      if (err.response && err.response.status === 404){
        setBrands([]);
        setFilteredProducts([]);
        setResultCount(0)
        //setNoResults(true);
        setSearchPerformed(true)
      } 
      else{
        console.error("Search failed: ", err)
      }
    }
  }


  //group producst by brands
  const getProductsByBrand = (brandId) => 
    filteredProducts
      .filter(p => p.supermarket_id === brandId)
      .slice(0, 6);
  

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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
            console.log("ok")
          }}
        >
          <TextField
            fullWidth
            placeholder="Search for products, shops"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </form>
        </Box>
        {/* Connect Wallet button */}
        <Button
          onClick={() => navigate("/wallet")}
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
