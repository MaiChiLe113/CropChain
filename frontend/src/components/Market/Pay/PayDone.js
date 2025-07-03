// /**
//  * - Author: Nguyen Thanh Tai
//  * - Student ID: 104808635
//  * - File: PayDone.js
//  * - Description: payment confirmation page
//  */

import React, { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import { NavLink } from "react-router-dom";
import SuccessIcon from "../../../images/icons/SuccessIcon.svg";
import CopyIcon from "../../../images/icons/CopyIcon.svg";

export default function PayDone() {
  const [txData, setTxData] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem("txData");
    if (stored) {
      setTxData(JSON.parse(stored));
      localStorage.removeItem("txData"); // Clean up
    }
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(txData.txHash);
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
      <Typography marginBottom={2} variant="h3" sx={{ fontSize: 60 }}>
        Ding ting!
      </Typography>
      <Typography variant="h6" sx={{ fontSize: 20 }}>
        Your transaction has been successful.
      </Typography>
      <img
        src={SuccessIcon}
        alt="Success"
        style={{ width: 150, height: 150, margin: 30 }}
      />

      <Typography fontSize={20} sx={{ mb: 1 }}>
        Product: <strong>{txData.product}</strong>
      </Typography>
      <Typography fontSize={20} sx={{ mb: 1 }}>
        Price: <strong>{txData.price} ETH</strong>
      </Typography>

      <Box marginBottom={2} display="flex" alignItems="center" gap={2}>
        <Typography variant="h4" sx={{ fontSize: 20, fontWeight: 300 }}>
          Transaction hash: {txData.txHash}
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

      <Button sx={{ height: 60, fontSize: 20 }} component={NavLink} to="/Market">
        Back To Market
      </Button>
    </Box>
  );
}
