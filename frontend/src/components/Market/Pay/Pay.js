/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Pay.js
 * - Description: page to confirm buying and shipping detail
 */
import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  TextField,
  Button,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Radio,
  FormControl,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { NavLink } from "react-router-dom";
import ProductsData from "../../../Data/ProductData";
import EthIcon from "../../../images/icons/EthIcon.svg";
import BackButton from "../../Elements/BackButton/BackButton";

// Styled component for product images
const Img = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover", // Ensures proper scaling
  margin: "auto",
  display: "flex",
});

// Component for displaying labeled text information
const TextColumn = ({ label, value }) => (
  <Box display="flex" justifyContent="space-between" alignItems="center">
    <Typography variant="h5" fontSize={20}>
      {label}
    </Typography>
    <Typography variant="h6" fontSize={20}>
      {value}
    </Typography>
  </Box>
);

// Component to display price with Ethereum icon
const Price = ({ price }) => (
  <Typography
    sx={{ display: "flex", alignItems: "center" }}
    variant="h6"
    fontSize={20}
  >
    {price}{" "}
    <img
      src={EthIcon}
      alt="eth"
      style={{ width: 18, height: 18, marginLeft: 4 }}
    />
  </Typography>
);

// Main Checkout Component
export default function Pay({ id = 3, quantity = 12, ship = 0.5 }) {
  // Fetch product details by ID
  const item = ProductsData.find((product) => product.id === Number(id));

  // Calculate total cost
  const productTotal = quantity * item.price;
  const totalPrice = productTotal + ship;

  // Form state
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address1: "",
    city: "",
    state: "",
    country: "",
  });

  const phoneRegex = /^\d{10,15}$/;
  const nameRegex = /^[A-Za-z\s'-]{2,}$/;
  const addressRegex = /^.{5,}$/;
  const cityRegex = /^[A-Za-z\s'-]{2,}$/;
  const stateRegex = /^[A-Za-z\s'-]{2,}$/;
  const countryRegex = /^[A-Za-z\s'-]{2,}$/;

  // Check if all required fields are filled and valid
  const isFormValid =
    nameRegex.test(form.firstName) &&
    nameRegex.test(form.lastName) &&
    phoneRegex.test(form.phone) &&
    addressRegex.test(form.address1) &&
    cityRegex.test(form.city) &&
    stateRegex.test(form.state) &&
    countryRegex.test(form.country);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Box padding={2} maxWidth={600} mx="auto">
      <BackButton />
      <Typography mt={1} gutterBottom variant="h4" fontSize={40}>
        Check Out
      </Typography>
      <Divider />
      {/* Product Details Card */}
      <Paper sx={{ p: 2, my: 4 }}>
        <Box
          display="flex"
          gap={4}
          flexDirection={{ xs: "column", md: "row" }}
          alignItems="center"
        >
          {/* Product Image */}
          <Box
            maxWidth={200}
            maxHeight={200}
            p={1}
            borderRadius={5}
            border="1px solid #89B35C"
          >
            <Img src={item.image} fit="contain" />
          </Box>

          {/* Product Details */}
          <Box width={300}>
            <TextColumn label="Product" value={item.title} />
            <TextColumn label="Category" value={item.type} />
            <TextColumn
              label="Price/Unit"
              value={<Price price={item.price} />}
            />
            <TextColumn label="Quantity" value={`${quantity} ${item.unit}`} />
            <Divider sx={{ my: 2 }} />
            <TextColumn label="TOTAL" value={<Price price={productTotal} />} />
          </Box>
        </Box>
      </Paper>
      <Divider />
      {/* Shipping Address Section */}
      <Typography mt={2} mb={1} variant="h4" fontSize={30}>
        1. Shipping Address
      </Typography>
      <Box display="flex" gap={2} mb={2}>
        <TextField
          required
          label="First name"
          placeholder="Jenny"
          fullWidth
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          error={!!form.firstName && !nameRegex.test(form.firstName)}
          helperText={
            !!form.firstName && !nameRegex.test(form.firstName)
              ? "Invalid name"
              : ""
          }
        />
        <TextField
          required
          label="Last name"
          placeholder="Wilson"
          fullWidth
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          error={!!form.lastName && !nameRegex.test(form.lastName)}
          helperText={
            !!form.lastName && !nameRegex.test(form.lastName)
              ? "Invalid name"
              : ""
          }
        />
      </Box>
      <TextField
        required
        label="Your phone number"
        placeholder="09xxxxxxxx"
        fullWidth
        name="phone"
        value={form.phone}
        onChange={handleChange}
        error={!!form.phone && !phoneRegex.test(form.phone)}
        helperText={
          !!form.phone && !phoneRegex.test(form.phone)
            ? "Invalid phone"
            : ""
        }
        sx={{ mb: 2 }}
      />
      <TextField
        required
        label="Your address line 1"
        placeholder="Street name & number"
        fullWidth
        name="address1"
        value={form.address1}
        onChange={handleChange}
        error={!!form.address1 && !addressRegex.test(form.address1)}
        helperText={
          !!form.address1 && !addressRegex.test(form.address1)
            ? "Invalid address"
            : ""
        }
        sx={{ mb: 2 }}
      />
      <TextField
        label="Your address line 2 (optional)"
        placeholder="Apartment, suite, unit, etc."
        fullWidth
        name="address2"
        value={form.address2 || ""}
        onChange={handleChange}
        sx={{ mb: 2 }}
      />
      <Box display="flex" gap={2} mb={2}>
        <TextField
          required
          label="City"
          placeholder="New York"
          fullWidth
          name="city"
          value={form.city}
          onChange={handleChange}
          error={!!form.city && !cityRegex.test(form.city)}
          helperText={
            !!form.city && !cityRegex.test(form.city)
              ? "Invalid city"
              : ""
          }
        />
        <TextField
          required
          label="State"
          placeholder="NY"
          fullWidth
          name="state"
          value={form.state}
          onChange={handleChange}
          error={!!form.state && !stateRegex.test(form.state)}
          helperText={
            !!form.state && !stateRegex.test(form.state)
              ? "Invalid state"
              : ""
          }
        />
        <TextField
          required
          label="Country"
          placeholder="United States"
          fullWidth
          name="country"
          value={form.country}
          onChange={handleChange}
          error={!!form.country && !countryRegex.test(form.country)}
          helperText={
            !!form.country && !countryRegex.test(form.country)
              ? "Invalid country"
              : ""
          }
        />
      </Box>
      {/* Payment Method Section */}
      <Typography mt={4} mb={1} variant="h4" fontSize={30}>
        2. Payment Method
      </Typography>
      <FormControlLabel
        control={<Radio checked />}
        label="Your linked wallet (0x1234abcd...)"
      />
      <Typography marginLeft={4}>Wallet Balance: 937.45 eth</Typography>
      {/* Order Review Section */}
      <Typography mt={4} mb={1} variant="h4" fontSize={30}>
        3. Review Your Order
      </Typography>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h5" fontSize={20}>
          Total products
        </Typography>
        <Typography variant="h6" fontSize={20}>
          1
        </Typography>
      </Box>{" "}
      <TextColumn
        label="Products Price"
        value={<Price price={productTotal} />}
      />
      <TextColumn label="Shipping Price" value={<Price price={ship} />} />
      {/* Total Price Calculation */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={1}
      >
        <Typography fontWeight="bold" variant="h5" fontSize={25}>
          TOTAL
        </Typography>
        <Typography fontWeight={"bold"} variant="h6" fontSize={25}>
          {totalPrice}
          <img src={EthIcon} alt="eth" style={{ width: 20, height: 20 }} />
        </Typography>
      </Box>
      <Divider />
      {/* Payment Confirmation Button */}
      <Button
        sx={{ height: 50, mt: 2 }}
        variant="contained"
        color="primary"
        component={NavLink}
        to="/paydone"
        disabled={!isFormValid}
      >
        Confirm Payment
      </Button>
    </Box>
  );
}
