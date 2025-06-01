import * as React from "react";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const Img = styled("img")({
  width: "100%",
  height: 150,
  objectFit: "cover",
  margin: "auto",
  display: "flex",
  borderRadius: 5,
});

export default function Card({ title, image, price, unit }) {
  return (
    <Paper
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
        <Img src={image} />
        <Box padding={1}>
          <Typography
            gutterBottom
            variant="h5"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </Typography>
          <Typography variant="h4">{price}</Typography>
          <Typography variant="h6">eth/{unit}</Typography>
        </Box>
        <Button color="primary">View Details</Button>
    </Paper>
  );
}
