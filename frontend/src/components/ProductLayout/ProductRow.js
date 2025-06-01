import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "./ProductCard.js";

export default function CardGrid({ data, start, end }) {
  return (
    <Box sx={{  padding: 1 }}>
      <Grid container spacing={1}>
        {data.slice(start, end).map((product) => (
          <Grid product key={product.id} size={{ xs: 12, sm: 4, md: 3, lg: 2 }}>
            <Card title={product.title} image={product.image} price={product.price} unit={product.unit} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

