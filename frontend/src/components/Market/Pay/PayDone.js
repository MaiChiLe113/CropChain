// /**
//  * - Author: Nguyen Thanh Tai
//  * - Student ID: 104808635
//  * - File: PayDone.js
//  * - Description: payment confirmation page
//  */

import React, { useState, useEffect } from "react";
import { Box, Typography, Button, Grid } from "@mui/material";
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

      <Box
        marginBottom={2}
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Product: <strong>{txData.product}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Quantity: <strong>{txData.quantity}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Unit Price: <strong>{txData.unitPrice} ETH</strong>
            </Typography>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Total Price: <strong>{txData.price} ETH</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Date: <strong>{txData.date}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Transaction Time: <strong>{txData.time}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Buyer: <strong>{txData.buyer}</strong>
            </Typography>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Address: <strong>{txData.address}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Seller: <strong>{txData.seller}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Block Number: <strong>{txData.blockNumber}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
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
          </Grid>
        </Grid>
      </Box>

      <Box display="flex" gap={2} marginTop={4}>
        <Button
          variant="outlined"
          color="secondary"
          sx={{ height: 50, fontSize: 16, flex: 1 }}
        >
          Download Receipt
        </Button>
        <Button
          variant="outlined"
          color="primary"
          sx={{ height: 50, fontSize: 16, flex: 1 }}
          component={NavLink}
          to="/history"
        >
          View Transaction History
        </Button>
      </Box>
      <Button
        sx={{ height: 60, fontSize: 20 }}
        component={NavLink}
        to="/Market"
      >
        Back To Market
      </Button>
    </Box>
  );
}
