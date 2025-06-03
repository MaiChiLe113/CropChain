import React from "react";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import theme from "../../../theme.js";
import { Link } from "react-router-dom";

const Img = styled("img")({
  width: "auto",
  height: 50,
  objectFit: "cover",
  margin: "left",
  marginRight: 10,
});

export default function BrandCard({ data, start, end }) {
  return (
    <>
    {data.slice(start, end).map((brand) => (
    <Paper
      sx={{
        width: "auto",
        display: "flex",
        justifyContent: "space-between",
        gap: 2,
        margin: "auto",
        padding: 2,
        marginTop: 4,
        marginBottom: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "Center", gap: 1 }}>
        <Img src={brand.image} />
        <Typography variant="h4" fontSize={40}>
          {brand.name}
        </Typography>
      </Box>
      <Button
        sx={{ width: "auto" }}
        color={"secondary"}
        component={Link}
        to={`/winmart/${brand.id}`}
      >
        Go To Shop &gt;
      </Button>
    </Paper>
    ))}
    </>
  );
}
