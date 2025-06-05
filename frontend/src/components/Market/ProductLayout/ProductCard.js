import * as React from "react";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

// Styled image component using MUI's styled API
const Img = styled("img")({
  width: "100%",
  height: 150,
  objectFit: "cover",
  margin: "auto",
  display: "flex",
  borderRadius: 5,
});

// Card component receives props for displaying product info
export default function Card({ id, 
                              title,  
                              image, 
                              price, 
                              unit, 
                              path="/buy/", 
                              label="View Details" }) {
  return (
    // Paper provides a material-style card with elevation
    <Paper
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* Product image */}
      <Img src={image} />

      {/* Product info section */}
      <Box padding={1}>
        {/* Product title, with ellipsis if too long */}
        <Typography
          gutterBottom
          variant="h5"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 1, // Limit title to 1 line
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </Typography>

        {/* Product price */}
        <Typography variant="h4">{price}</Typography>

        {/* Product unit */}
        <Typography variant="h6">eth/{unit}</Typography>
      </Box>

      {/* Button to view more details */}
      <Button color="primary"
      component={Link}
      to={`${path}${id}`}>{label}</Button>
    </Paper>
  );
}
