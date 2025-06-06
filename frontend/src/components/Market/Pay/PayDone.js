import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { NavLink } from "react-router-dom";
import SuccessIcon from "../../../images/icons/SuccessIcon.svg";
import CopyIcon from "../../../images/icons/CopyIcon.svg";

export default function PayDone({ transactionCode = "38dfsuh46228f3gby" }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(transactionCode);
  };
  return (
    <Box
      padding={10}
      display={"flex"}
      flexDirection={"column"}
      alignItems={"center"}
      maxWidth={600}
      mx={"auto"}
    >
      <Typography
        marginBottom={2}
        alignItems={"center"}
        variant="h3"
        sx={{ fontSize: 60 }}
      >
        Ding ting!
      </Typography>
      <Typography alignItems={"center"} variant="h6" sx={{ fontSize: 20 }}>
        Your transaction has been successful.
      </Typography>
      <img
        src={SuccessIcon}
        alt="Success"
        style={{ width: 150, height: 150, margin: 30 }}
      />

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
