/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: BrandCard.js
 * - Description: reusable component of displaying card for brands
 */
import React from "react";
import { styled } from "@mui/material/styles"; // Material UI's styling utility
import Paper from "@mui/material/Paper"; // Styled container for the brand card
import Typography from "@mui/material/Typography"; // Text styling component
import Button from "@mui/material/Button"; // Clickable button
import Box from "@mui/material/Box"; // Layout structuring
import { Link } from "react-router-dom"; // Navigation utility

// Styled component for brand images
const Img = styled("img")({
  width: "auto",
  height: 50,
  objectFit: "cover", // Ensures proper image display
  marginRight: 10, // Adds spacing
});

// BrandCard component displays brand details and a navigation button
export default function BrandCard({ data, id }) {
  // Finds the matching brand object based on the provided ID
  const brand = data.find((product) => product.id === Number(id));

  return (
    <>
      {/* Main card container */}
      <Paper
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          margin: "auto",
          padding: 2,
          marginTop: 4,
          marginBottom: 2,
        }}
      >
        {/* Brand logo and name */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Img src={brand.image} />
          <Typography variant="h4" fontSize={40}>
            {brand.name}
          </Typography>
        </Box>

        {/* Navigation button to brand shop */}
        <Button
          sx={{ width: "auto" }}
          color={"secondary"}
          component={Link}
          to={`/winmart/${brand.id}`}
        >
          Go To Shop &gt;
        </Button>
      </Paper>
    </>
  );
}