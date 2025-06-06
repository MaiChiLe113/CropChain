import React from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

export function useProtectedNavAlert(user) {
  const [openWarning, setOpenWarning] = React.useState(false);

  const handleProtectedNav = (e, path) => {
    if (!user) {
      e.preventDefault();
      setOpenWarning(true);
    }
  };

  const handleCloseWarning = (event, reason) => {
    if (reason === "clickaway") return;
    setOpenWarning(false);
  };

  const AlertSnackbar = (
    <Snackbar
      open={openWarning}
      autoHideDuration={3000}
      onClose={handleCloseWarning}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <MuiAlert
        onClose={handleCloseWarning}
        severity="warning"
        sx={{ width: "100%" }}
      >
        You must be logged in as a partner to access this page
      </MuiAlert>
    </Snackbar>
  );

  return { handleProtectedNav, AlertSnackbar };
}
