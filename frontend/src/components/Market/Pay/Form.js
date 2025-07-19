import React from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  TextField,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import EthIcon from "../../../images/icons/EthIcon.svg";

const Img = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  margin: "auto",
  display: "flex",
});

const TextColumn = ({ label, value }) => (
  <Box display="flex" justifyContent="space-between" alignItems="center">
    <Typography variant="h5" fontSize={20}>{label}</Typography>
    <Typography variant="h6" fontSize={20}>{value}</Typography>
  </Box>
);

const Price = ({ price }) => (
  <Typography sx={{ display: "flex", alignItems: "center" }} variant="h6" fontSize={20}>
    {price}
    <img src={EthIcon} alt="eth" style={{ width: 18, height: 18, marginLeft: 4 }} />
  </Typography>
);

export default function Form({
  item,
  quantity,
  form,
  handleChange,
  isFormValid,
  ship = 0.5,
  productTotal,
  totalPrice,
  walletAddress,
  walletBalance,
}) {
  return (
    <Box>
      {/* Product Info */}
      <Paper sx={{ p: 2, my: 4 }}>
        <Box
          display="flex"
          gap={4}
          flexDirection={{ xs: "column", md: "row" }}
          alignItems="center"
        >
          <Box maxWidth={200} maxHeight={200} p={1} borderRadius={5} border="1px solid #89B35C">
            <Img src={item.img} fit="contain" />
          </Box>
          <Box width={300}>
            <TextColumn label="Product" value={item.title} />
            <TextColumn label="Category" value={item.type} />
            <TextColumn label="Price/Unit" value={<Price price={item.price} />} />
            <TextColumn label="Quantity" value={`${quantity} ${item.unit}`} />
            <Divider sx={{ my: 2 }} />
            <TextColumn label="TOTAL" value={<Price price={productTotal} />} />
          </Box>
        </Box>
      </Paper>

      {/* Shipping Address */}
      <Typography mt={2} mb={1} variant="h4" fontSize={30}>1. Shipping Address</Typography>
      <Box display="flex" gap={2} mb={2}>
        <TextField fullWidth name="firstName" label="First name" placeholder="Jenny"
          value={form.firstName} onChange={handleChange}
          error={!!form.firstName && !/^[A-Za-z\s]+$/.test(form.firstName)}
        />
        <TextField fullWidth name="lastName" label="Last name" placeholder="Wilson"
          value={form.lastName} onChange={handleChange}
          error={!!form.lastName && !/^[A-Za-z\s]+$/.test(form.lastName)}
        />
      </Box>
      <TextField fullWidth name="phone" label="Your phone number"
        value={form.phone} onChange={handleChange}
        error={!!form.phone && !/^\d{8,15}$/.test(form.phone)} sx={{ mb: 2 }}
      />
      <TextField fullWidth name="address1" label="Your address line 1"
        value={form.address1} onChange={handleChange}
        error={!!form.address1 && !/^.+$/.test(form.address1)} sx={{ mb: 2 }}
      />
      <TextField fullWidth name="address2" label="Your address line 2 (optional)"
        value={form.address2 || ""} onChange={handleChange} sx={{ mb: 2 }}
      />
      <Box display="flex" gap={2} mb={2}>
        <TextField fullWidth name="city" label="City"
          value={form.city} onChange={handleChange}
          error={!!form.city && !/^[A-Za-z\s]+$/.test(form.city)}
        />
        <TextField fullWidth name="state" label="State"
          value={form.state} onChange={handleChange}
          error={!!form.state && !/^[A-Za-z\s]+$/.test(form.state)}
        />
        <TextField fullWidth name="country" label="Country"
          value={form.country} onChange={handleChange}
          error={!!form.country && !/^[A-Za-z\s]+$/.test(form.country)}
        />
      </Box>

      {/* Payment Info */}
      <Typography mt={4} mb={1} variant="h4" fontSize={30}>2. Payment Method</Typography>
      <FormControlLabel
        control={<Radio checked />}
        label={`Your linked wallet (${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)})`}
      />
      <Typography marginLeft={4}>Wallet Balance: {walletBalance} ETH</Typography>

      {/* Review */}
      <Typography mt={4} mb={1} variant="h4" fontSize={30}>3. Review Your Order</Typography>
      <TextColumn label="Total products" value="1" />
      <TextColumn label="Products Price" value={<Price price={productTotal} />} />
      <TextColumn label="Shipping Price" value={<Price price={ship} />} />
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Typography fontWeight="bold" variant="h5" fontSize={25}>TOTAL</Typography>
        <Typography fontWeight="bold" variant="h6" fontSize={25}>
          {totalPrice} <img src={EthIcon} alt="eth" style={{ width: 20, height: 20 }} />
        </Typography>
      </Box>
      <Divider />
    </Box>
  );
}
