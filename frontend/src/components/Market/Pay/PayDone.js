import React from "react";
import { Box, Typography, Button, Grid } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import SuccessIcon from "../../../images/icons/SuccessIcon.svg";
import CopyIcon from "../../../images/icons/CopyIcon.svg";

export default function PayDone() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get transaction data from location state
  const txData = location.state || {};

  console.log("💳 PayDone received data:", txData);

  const handleCopy = () => {
    if (txData.txHash) {
      navigator.clipboard.writeText(txData.txHash);
      alert("Transaction hash copied to clipboard!");
    }
  };

  const handleViewHistory = () => {
    navigate("/history");
  };

  const handleBackToMarket = () => {
    navigate("/market");
  };

  const handleDownloadReceipt = () => {
    // Create a simple receipt
    const receipt = `
CROPCHAIN PURCHASE RECEIPT
========================
Product: ${txData.product || "N/A"}
Quantity: ${txData.quantity || "N/A"}
Unit Price: $${txData.unitPrice || "N/A"}
Total Price: ${txData.price || "N/A"} ETH
Date: ${txData.date || "N/A"}
Time: ${txData.time || "N/A"}
Buyer: ${txData.buyer || "N/A"}
Transaction Hash: ${txData.txHash || "N/A"}
========================
Thank you for shopping with CropChain!
    `;

    const blob = new Blob([receipt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cropchain_receipt_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // If no transaction data, redirect back to market
  if (!txData.txHash) {
    return (
      <Box
        padding={10}
        display="flex"
        flexDirection="column"
        alignItems="center"
        maxWidth={600}
        mx="auto"
      >
        <Typography variant="h4" color="error" gutterBottom>
          No transaction data found
        </Typography>
        <Typography variant="body1" gutterBottom>
          It looks like you navigated here directly. Please complete a purchase
          first.
        </Typography>
        <Button variant="contained" onClick={handleBackToMarket} sx={{ mt: 2 }}>
          Go to Market
        </Button>
      </Box>
    );
  }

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
              Product: <strong>{txData.product || "N/A"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Quantity: <strong>{txData.quantity || "N/A"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Unit Price: <strong>${txData.unitPrice || "N/A"}</strong>
            </Typography>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Total Price: <strong>{txData.price || "N/A"} ETH</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Date: <strong>{txData.date || "N/A"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Transaction Time: <strong>{txData.time || "N/A"}</strong>
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Buyer:{" "}
              <strong>
                {txData.buyer
                  ? `${txData.buyer.slice(0, 6)}...${txData.buyer.slice(-4)}`
                  : "N/A"}
              </strong>
            </Typography>
            {txData.address && (
              <Typography fontSize={20} sx={{ mb: 1 }}>
                Address: <strong>{txData.address}</strong>
              </Typography>
            )}
          </Grid>
          <Grid item xs={6}>
            <Typography fontSize={20} sx={{ mb: 1 }}>
              Seller: <strong>{txData.seller || "CropChain Store"}</strong>
            </Typography>
          </Grid>
          {txData.blockNumber && (
            <Grid item xs={6}>
              <Typography fontSize={20} sx={{ mb: 1 }}>
                Block Number: <strong>{txData.blockNumber}</strong>
              </Typography>
            </Grid>
          )}
          <Grid item xs={12}>
            <Box
              marginBottom={2}
              display="flex"
              alignItems="center"
              gap={2}
              flexWrap="wrap"
            >
              <Typography variant="h4" sx={{ fontSize: 16, fontWeight: 300 }}>
                Transaction hash:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "monospace",
                  fontSize: 14,
                  wordBreak: "break-all",
                  flex: 1,
                }}
              >
                {txData.txHash || "N/A"}
              </Typography>
              {txData.txHash && (
                <Button
                  sx={{ width: "auto" }}
                  color="info"
                  variant="outlined"
                  onClick={handleCopy}
                  size="small"
                >
                  <img
                    src={CopyIcon}
                    alt="Copy icon"
                    style={{ width: 15, height: 15, marginRight: 10 }}
                  />
                  Copy
                </Button>
              )}
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Box
        display="flex"
        gap={2}
        marginTop={4}
        marginBottom={2}
        flexWrap="wrap"
      >
        <Button
          variant="outlined"
          color="primary"
          sx={{ height: 50, fontSize: 16, flex: 1, minWidth: 200 }}
          onClick={handleDownloadReceipt}
        >
          Download Receipt
        </Button>
        <Button
          variant="outlined"
          color="primary"
          sx={{ height: 50, fontSize: 16, flex: 1, minWidth: 200 }}
          onClick={handleViewHistory}
        >
          View Transaction History
        </Button>
      </Box>

      <Button
        sx={{ height: 60, fontSize: 20, mt: 2, minWidth: 300 }}
        variant="contained"
        onClick={handleBackToMarket}
      >
        Back To Market
      </Button>
    </Box>
  );
}
