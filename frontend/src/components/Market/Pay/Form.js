// Updated Form.js - Replace your entire Form.js with this:
import React from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  TextField,
  FormControlLabel,
  Radio,
  Button,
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

const Price = ({ price, showETH = false }) => (
  <Typography sx={{ display: "flex", alignItems: "center" }} variant="h6" fontSize={20}>
    {showETH ? `${price} ETH` : `$${price}`}
    {showETH && <img src={EthIcon} alt="eth" style={{ width: 18, height: 18, marginLeft: 4 }} />}
  </Typography>
);

export default function Form({
  item,
  quantity,
  form,
  handleChange,
  isFormValid,
  ship,
  productTotal,
  totalPrice,
  walletAddress,
  walletBalance,
  // New props for currency switching
  showETHPrice = false,
  setShowETHPrice,
  productTotalETH,
  totalPriceETH,
  USD_TO_ETH_RATE,
  SHIPPING_FEE_ETH,
  SHIPPING_FEE_USD,
}) {
  return (
    <Box>
      {/* Product Info */}
      <Paper sx={{ p: 2, my: 4 }}>
              {setShowETHPrice && (
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Button 
            variant={!showETHPrice ? "contained" : "outlined"}
            onClick={() => setShowETHPrice(false)}
            size="small"
          >
            USD View
          </Button>
          <Button 
            variant={showETHPrice ? "contained" : "outlined"}
            onClick={() => setShowETHPrice(true)}
            size="small"
          >
            ETH View
          </Button>
        </Box>
      )}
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
            <TextColumn label="Product" value={item.name} />
            <TextColumn label="Category" value={item.type} />
            <TextColumn 
              label="Price/Unit" 
              value={<Price 
                price={showETHPrice ? (item.price * USD_TO_ETH_RATE).toFixed(6) : item.price.toFixed(2)} 
                showETH={showETHPrice} 
              />} 
            />
            <TextColumn label="Quantity" value={`${quantity} ${item.unit}`} />
            <Divider sx={{ my: 2 }} />
            <TextColumn 
              label="TOTAL" 
              value={<Price 
                price={showETHPrice ? productTotalETH : productTotal.toFixed(2)} 
                showETH={showETHPrice} 
              />} 
            />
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
        label={`MetaMask Wallet: ${walletAddress}`}
      />

      {/* Review with Currency Toggle */}
      <Typography mt={4} mb={1} variant="h4" fontSize={30}>3. Review Your Order</Typography>
      
      {/* Currency Toggle Buttons */}


      <TextColumn label="Total products" value="1" />
      <TextColumn 
        label="Products Price" 
        value={<Price 
          price={showETHPrice ? productTotalETH : productTotal.toFixed(2)} 
          showETH={showETHPrice} 
        />} 
      />
      <TextColumn 
        label="Shipping Price" 
        value={<Price 
          price={showETHPrice ? SHIPPING_FEE_ETH : SHIPPING_FEE_USD.toFixed(2)} 
          showETH={showETHPrice} 
        />} 
      />
      
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Typography fontWeight="bold" variant="h5" fontSize={25}>TOTAL</Typography>
        <Typography fontWeight="bold" variant="h6" fontSize={25}>
          {showETHPrice ? `${totalPriceETH} ETH` : `$${totalPrice}`}
          {showETHPrice && <img src={EthIcon} alt="eth" style={{ width: 20, height: 20, marginLeft: 4 }} />}
        </Typography>
      </Box>
      
      {/* Exchange Rate Info */}
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        Exchange Rate: 1 USD = {USD_TO_ETH_RATE} ETH
        {showETHPrice && ` • USD Total: $${totalPrice}`}
        {!showETHPrice && ` • ETH Total: ${totalPriceETH} ETH`}
      </Typography>
      
      <Divider />
    </Box>
  );
}