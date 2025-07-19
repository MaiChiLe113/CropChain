/**
 * - Author: Nguyen Thanh Tai
 * - File: GlobalSnackbar.js
 * - Description: Reusable MUI Snackbar for global messages
 */
import React from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

const GlobalSnackbar = ({ open, onClose, message, severity = "success", duration = 3000 }) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <MuiAlert
        onClose={onClose}
        severity={severity}
        sx={{ width: "100%" }}
        elevation={6}
        variant="filled"
      >
        {message}
      </MuiAlert>
    </Snackbar>
  );
};

export default GlobalSnackbar;
