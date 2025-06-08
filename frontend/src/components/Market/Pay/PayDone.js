/**
 * - Author: Nguyen Thanh Tai
 * - Student ID: 104808635
 * - File: PayDone.js
 * - description: payment confirmation
 */
import React from "react";
import { Box, Typography, Button } from "@mui/material"; // UI components for layout and styling
import { NavLink } from "react-router-dom"; // Enables navigation within the app
import SuccessIcon from "../../../images/icons/SuccessIcon.svg"; // Success confirmation icon
import CopyIcon from "../../../images/icons/CopyIcon.svg"; // Copy button icon

// PayDone Component - Displays a success message after completing a transaction
export default function PayDone({ transactionCode = "38dfsuh46228f3gby" }) {
  // Function to copy the transaction code to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(transactionCode);
  };

  return (
    <Box
      padding={10}
      display="flex"
      flexDirection="column"
      alignItems="center"
      maxWidth={600}
      mx="auto"
    >
      {/* Transaction success message */}
      <Typography marginBottom={2} variant="h3" sx={{ fontSize: 60 }}>
        Ding ting!
      </Typography>
      <Typography variant="h6" sx={{ fontSize: 20 }}>
        Your transaction has been successful.
      </Typography>
      {/* Success confirmation icon */}
      <img
        src={SuccessIcon}
        alt="Success"
        style={{ width: 150, height: 150, margin: 30 }}
      />

      {/* Transaction code display with copy button */}
      <Box marginBottom={2} display="flex" alignItems="center" gap={2}>
        <Typography variant="h4" sx={{ fontSize: 20, fontWeight: 300 }}>
          Transaction code: {transactionCode}
        </Typography>
        <Button
          sx={{ width: "auto" }}
          color="info"
          variant="outlined"
          onClick={handleCopy}
        >
          <img
            src={CopyIcon}
            alt="Copy icon"
            style={{ width: 15, height: 15, marginRight: 10 }}
          />{" "}
          Copy
        </Button>
      </Box>

      {/* Navigation back to market */}
      <Button sx={{ height: 60, fontSize: 20 }} component={NavLink} to="/Market">
        Back To Market
      </Button>
    </Box>
  );
}