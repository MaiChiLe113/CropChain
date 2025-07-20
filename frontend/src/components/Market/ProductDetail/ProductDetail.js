/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: ProductDetail.js
 * - Description: for customer viewing product
 */

// Import React and MUI components
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { styled } from "@mui/material/styles";
import { Typography, Chip } from "@mui/material";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

//import axios
import axios from "axios";

// Import components and data
//import ProductsData from "../../../Data/ProductData";
import BackButton from "../../Elements/BackButton/BackButton";

// Import icons
import EthIcon from "../../../images/icons/EthIcon.svg";
import CopyIcon from "../../../images/icons/CopyIcon.svg";

// Custom styled image component
const Img = styled("img")({
  width: "100%",
  height: 400,
  objectFit: "cover",
  margin: "auto",
  display: "flex",
  borderRadius: 10,
});

export default function ProductDetail() {
  // Get the product with its id from ProductsData
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/api/products/${id}`
        );
        setItem(response.data);
      } catch (error) {
        console.error("error fetching product: ", error);
      }
    };
    fetchProduct();
  }, [id]);

  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  if (!item) {
    return <div>Loading...</div>;
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(item.code);
  };
  const getStockStatus = (stock) => {
  if (stock === 0) return { label: 'Out of Stock', color: 'error', disabled: true };
  if (stock < 5) return { label: `Only ${stock} left`, color: 'warning', disabled: false };
  return { label: 'In Stock', color: 'success', disabled: false };
  };

  console.log(item);
  return (
    <Box padding={2}>
      {/* Back button */}
      <BackButton />

      {/* Main container */}
      <Box
        padding={2}
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        {/* Centered grid for image and product details */}
        <Box display="flex">
          <Grid container spacing={4} alignItems="center">
            {/* Left column: product image */}
            <Grid item xs={12} md={6}>
              <Box padding={2} borderRadius={5} border="1px solid #89B35C">
                <Img src={item.img} fit="contain" />
              </Box>
            </Grid>

            {/* Right column: product info */}
            <Grid item xs={12} md={6} sx={{ width: 400 }}>
              <Box width="100%">
                {/* Product title */}
                <Typography variant="h4" fontSize={40}>
                  {item.title}
                </Typography>

                {/* Product price with ETH icon */}
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="h6" fontSize={50}>
                    {item.price}
                  </Typography>
                  <img
                    src={EthIcon}
                    alt="eth"
                    style={{ width: 40, height: 40 }}
                  />
                </Box>

                {/* Product category, unit and stock */}
                <Typography variant="h5" fontSize={20}>
                  Category: {item.type}
                </Typography>
                <Typography variant="h5" fontSize={20}>
                  Unit: {item.unit}
                </Typography>
                <Typography marginBottom={2} variant="h5" fontSize={20}>
                  Remaining: {item.stock}
                </Typography>

                {/* Copy product code button */}
                <Box
                  marginBottom={2}
                  display="flex"
                  alignItems="center"
                  gap={2}
                >
                  <Typography
                    variant="h4"
                    sx={{ fontSize: 15, fontWeight: 300 }}
                  >
                    Product code: {item.code}
                  </Typography>
                  <Button
                    sx={{ width: "auto" }}
                    color="info"
                    variant="outlined"
                    onClick={handleCopy}
                  >
                    <img
                      src={CopyIcon}
                      alt="Copy icon"
                      style={{ width: 15, height: 15, marginRight: 10 }}
                    />{" "}
                    Copy
                  </Button>
                  <Button
                    sx={{ width: "auto" }}
                    color="info"
                    //variant="outlined"
                    onClick={() => navigate("/trace", { state: { code: item.code } })}
                  >
                    Trace Now &gt;
                  </Button>
                </Box>

                {/* Divider line */}
                <Divider></Divider>

                {/* Quantity input */}
                <TextField
                  label={"Quantity"}
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  slotProps={{ input: { min: 1 } }}
                  sx={{ marginTop: 2 }}
                ></TextField>

                {/* Buy and Add to Cart buttons */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "auto",
                    marginTop: 2,
                    gap: 1,
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <Chip
                      label={getStockStatus(item.stock).label}
                      color={getStockStatus(item.stock).color}
                    size="small"
                    variant="outlined"
                  />
                  {item.stock < 5 && item.stock > 0 && (
                    <Typography variant="caption" color="warning.main">
                      Low stock!
                    </Typography>
                  )}
                </Box>
                <Button 
                  fullWidth
                  sx={{ fontSize: 20, height: 60 }}
                  variant="contained"
                  disabled={getStockStatus(item.stock).disabled}
                  onClick={() => {
                    if (item.stock === 0) {
                      alert("This product is out of stock!");
                      return;
                    }
                    navigate("/pay", { state: { item, quantity: 1 } });
                  }}
                >
                  {item.stock === 0 ? 'Out of Stock' : 'Buy Now'}
                </Button>

                  <Button fullWidth sx={{ height: 60 }} color="secondary">
                    Add To Cart
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Description section (placed below the Grid) */}
        <Box
          marginTop={4}
          maxWidth={870}
          padding={2}
          borderRadius={5}
          width={"100%"}
          border="1px solid #386641"
        >
          <Typography variant="h5">About The Product: {item.des}</Typography>
        </Box>
      </Box>
    </Box>
  );
}
