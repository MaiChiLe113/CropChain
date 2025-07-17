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
import { Button, Box, Typography } from "@mui/material";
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

  // Filters product list based on search input
  // const filteredProducts = ProductsData.filter((item) =>
  //   (item.title?.toLowerCase() || "").includes(search.toLowerCase())
  // );

  //Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [brandsRes, productsRes] = await Promise.all([
          axios.get("http://localhost:8000/api/brands"),
          axios.get("http://localhost:8000/api/products"),
        ]);
        // const brandsData = await brandsRes.json()
        // const productsData = await productsRes.json()

        setBrands(brandsRes.data);
        setProducts(productsRes.data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (search.trim() === "") {
      setFilteredProducts(products);
    } else {
      const lowerSearch = search.toLowerCase();
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(lowerSearch) ||
          (product.description &&
            product.description.toLowerCase().includes(lowerSearch))
      );
      setFilteredProducts(filtered);
    }
  }, [search, products]);

  //group producst by brands
  const getProductsByBrand = (brandId) => {
    return filteredProducts
      .filter((product) => product.supermarket_id === brandId)
      .slice(0, 6);
  };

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

      {/* Display brand sections with product grids */}
      {/* <BrandCard data={BrandData} id={1} />
      <CardGrid data={filteredProducts} start={0} end={6} />
      <BrandCard data={BrandData} id={2} />
      <CardGrid data={filteredProducts} start={10} end={16} />
      <BrandCard data={BrandData} id={3} />
      <CardGrid data={filteredProducts} start={20} end={26} />
      <BrandCard data={BrandData} id={4} />
      <CardGrid data={filteredProducts} start={30} end={36} /> */}

      {brands.map((brand) => (
        <Box key={brand.id}>
          <BrandCard data={brand} />
          <CardGrid data={getProductsByBrand(brand.id)} />
        </Box>
      ))}
    </Box>
  );
}
