import React, {useState} from "react";
import Box from "@mui/material/Box";
import { MenuItem, FormControl, Select } from "@mui/material";

export default function Filter({ selection, setSelection}) {
    const handleChange = (event) => {
    setSelection(event.target.value);
    }

  return (
      <FormControl sx={{ marginBottom: 0, width: 150}}>
        <Select value={selection} onChange={handleChange}>
          <MenuItem value="all">All Products</MenuItem>
          <MenuItem value="leafy">Leafy Greens</MenuItem>
          <MenuItem value="root">Root Vegetables</MenuItem>
          <MenuItem value="fruits">Fruits & Gourds</MenuItem>
          <MenuItem value="others">Others</MenuItem>
        </Select>
      </FormControl>
  );
}
