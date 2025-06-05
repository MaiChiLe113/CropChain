import React from "react";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import ProductsData from "../../../Data/ProductData";
import { Paper, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import EthIcon from "../../../images/icons/EthIcon.svg";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import BackButton from "../../BackButton/BackButton";


const Img = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  margin: "auto",
  display: "flex",
});

export default function Pay() {
  const { id } = useParams();
  const item = ProductsData.find((product) => product.id === 3);
  const navigate = useNavigate();

  return (
    <Box padding={2} maxWidth={600} mx="auto">
        <BackButton/>
      <Typography marginTop={1} gutterBottom variant="h4" fontSize={40}>
        Check Out
      </Typography>
      <Divider></Divider>
      <Paper
        sx={{
          padding: 2,
          marginTop: 4,
          marginBottom: 4,
        }}
      >
        <Box
          alignItems="center"
          display="flex"
          gap={4}
          flexDirection={{ xs: "column", md: "row" }}
        >
          <Box
            maxWidth={200}
            maxHeight={200}
            padding={1}
            borderRadius={5}
            border="1px solid #89B35C"
          >
            <Img src={item.image} fit="contain" />
          </Box>
          <Box width={300}>
            <Box
              flexDirection={"row"}
              display="flex"
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Typography variant="h5" fontSize={20}>
                Product
              </Typography>
              <Typography variant="h6" fontSize={20}>
                {item.title}
              </Typography>
            </Box>
            <Box
              flexDirection={"row"}
              display="flex"
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Typography variant="h5" fontSize={20}>
                Category
              </Typography>
              <Typography variant="h6" fontSize={20}>
                {item.type}
              </Typography>
            </Box>
            <Box
              flexDirection={"row"}
              display="flex"
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Typography variant="h5" fontSize={20}>
                Price/Unit
              </Typography>
              <Typography variant="h6" fontSize={20}>
                {item.price}
                <img src={EthIcon} style={{ width: 20, height: 20 }} />
              </Typography>
            </Box>
            <Box
              flexDirection={"row"}
              display="flex"
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Typography variant="h5" fontSize={20}>
                Quantity
              </Typography>
              <Typography variant="h6" fontSize={20}>
                3 {item.unit}
              </Typography>
            </Box>
            <Divider sx={{ marginBottom: 2, marginTop: 2 }}></Divider>
            <Box
              flexDirection={"row"}
              display="flex"
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Typography fontWeight={"bold"} variant="h5" fontSize={20}>
                TOTAL
              </Typography>
              <Typography fontWeight={"bold"} variant="h6" fontSize={20}>
                {item.price}
                <img src={EthIcon} style={{ width: 20, height: 20 }} />
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>
      <Divider></Divider>
      <Typography marginTop={2} marginBottom={1} variant="h4" fontSize={30}>
        1. Shipping Address
      </Typography>
      <Box
        flexDirection={"row"}
        display="flex"
        alignItems={"center"}
        justifyContent={"space-between"}
        gap={2}
        marginBottom={2}
      >
        <TextField label="First name *" placeholder="Jenny"></TextField>
        <TextField label="Last name *" placeholder="Wilson"></TextField>
      </Box>
      <TextField
        sx={{ marginBottom: 2 }}
        label="Your address line 1 *"
        placeholder="Street name & number"
      ></TextField>
      <TextField
        sx={{ marginBottom: 2 }}
        label="Your address line 2 (optional)"
        placeholder="Apartment, suite, unit, ect."
      ></TextField>
      <Box
        flexDirection={"row"}
        display="flex"
        alignItems={"center"}
        justifyContent={"space-between"}
        gap={2}
        marginBottom={2}
      >
        <TextField label="City *" placeholder="New York"></TextField>
        <TextField label="State *" placeholder="NY"></TextField>
        <TextField label="Country *" placeholder="United States"></TextField>
      </Box>
      <Typography marginTop={4} marginBottom={1} variant="h4" fontSize={30}>
        2. Payment Method
      </Typography>
      <FormGroup>
      <FormControlLabel required control={<Checkbox size="large"/>} label="Your linked wallet (1234abcd...)" />
    </FormGroup>
      <Typography marginTop={4} marginBottom={1} variant="h4" fontSize={30}>
        3. Review Your Order
      </Typography>
      <Box
        flexDirection={"row"}
        display="flex"
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Typography variant="h5" fontSize={20}>
          Products
        </Typography>
        <Typography fontWeight={"bold"} variant="h6" fontSize={20}>
          {item.price}
          <img src={EthIcon} style={{ width: 20, height: 20 }} />
        </Typography>
      </Box>
      <Box
        flexDirection={"row"}
        display="flex"
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Typography variant="h5" fontSize={20}>
          Shipping
        </Typography>
        <Typography fontWeight={"bold"} variant="h6" fontSize={20}>
          0
          <img src={EthIcon} style={{ width: 20, height: 20 }} />
        </Typography>
      </Box>
      <Box
        flexDirection={"row"}
        display="flex"
        alignItems={"center"}
        justifyContent={"space-between"}
        marginBottom={1}
      >
        <Typography fontWeight={"bold"} variant="h5" fontSize={25}>
          TOTAL
        </Typography>
        <Typography fontWeight={"bold"} variant="h6" fontSize={25}>
          {item.price}
          <img src={EthIcon} style={{ width: 20, height: 20 }} />
        </Typography>
      </Box>
      <Divider></Divider>
      <Button sx={{ height: 50, marginTop: 2 }}>Confirm Payment</Button>
    </Box>
  );
}
