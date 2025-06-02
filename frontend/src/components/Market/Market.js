import { Link } from "react-router-dom";
import {
  Button,
  Box,
  
} from "@mui/material";
import ProductsData from "../../Data/ProductData.js";
import BrandCard from "../Brand Card/BrandCard";
import CardGrid from "../ProductLayout/ProductRow.js";
import BrandData from "../../Data/BrandData.js";
import TextField from "@mui/material/TextField";



export default function Market() {
  return (
    <Box sx={{ padding: 2 }}>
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
        <Box sx={{ flexGrow: 1 }}>
          <TextField
            placeholder="Search for products, shops"
          />
        </Box>
        <Button
          component={Link}
          to="/wallet"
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
    
      <BrandCard data={BrandData} start={0} end={1} />
      <CardGrid data={ProductsData} start={0} end={6} />
      <BrandCard data={BrandData} start={1} end={2} />
      <CardGrid data={ProductsData} start={10} end={16} />
    </Box>
  );
}
