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
import Filter from "../Filter/Filter";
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





  // State to hold current product type selection; default to "all"
  const [selection, setSelection] = useState("all");

  // State for search input, initially empty
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  // Filter products based on selection and search query
  const filteredData = brand? 
    products.filter((item) => {
      const matchesShop = item.supermarket_id === brand.id; // only show this brand's products
      const matchesSelection =
        selection === "all" ? true : item.type === selection;
      const matchesSearch =
        (item.title?.toLowerCase() || "").includes(search.toLowerCase()) ||
        (item.shop?.toLowerCase() || "").includes(search.toLowerCase());

    return matchesShop && matchesSelection && (search === "" || matchesSearch);
    })
  : [];

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Failed to load products", err);
      });
  }, []);

    if (!brand) {
    return <div>Loading...</div>;
  }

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
      <CardGrid
        data={filteredData}
        start={0}
        end={filteredData.length}
        path="/buy/"
        label="View Details"
      />
    </Box>
  );
}
