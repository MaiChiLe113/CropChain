import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "./ProductCard.js";

// A grid layout to render product cards in a responsive format
export default function CardGrid({ data, start, end }) {
  return (
    <Box sx={{ padding: 1 }}>
      {/* Create a responsive grid container */}
      <Grid container spacing={1}>
        {/* Display only a portion of the whole data */}
        {data.slice(start, end).map((product) => (
          // Each product rendered as a grid item
          <Grid
            item
            key={product.id}
            // 'item' is important! Also make sure to use 'xs' etc., not 'size'
            xs={12}
            sm={4}
            md={3}
            lg={2}
          >
            {/* Render product card with relevant props */}
            <Card
              title={product.title}
              image={product.image}
              price={product.price}
              unit={product.unit}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
