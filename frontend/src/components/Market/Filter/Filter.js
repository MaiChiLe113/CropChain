/**
 * - Author: Nguyen Thanh Tai
 * - Student ID: 104808635
 * - File: Filter.js
 * - description: Filter function used in shop and manage
 */
import React, { useState } from "react";
import { MenuItem, FormControl, Select } from "@mui/material";

// Filter component receives selection and setSelection from parent
export default function Filter({ selection, setSelection }) {
  // Handle dropdown value change
  const handleChange = (event) => {
    setSelection(event.target.value); // Update selected value in parent
  };

  return (
    // Wrapper with custom width for the dropdown
    <FormControl sx={{ marginBottom: 0, width: 150 }}>
      {/* Dropdown component with options */}
      <Select value={selection} onChange={handleChange}>
        <MenuItem value="all">All Products</MenuItem>
        <MenuItem value="Leafy Greens">Leafy Greens</MenuItem>
        <MenuItem value="Root Vegetables">Root Vegetables</MenuItem>
        <MenuItem value="Fruits & Gourds">Fruits & Gourds</MenuItem>
        <MenuItem value="Others">Others</MenuItem>
      </Select>
    </FormControl>
  );
}
