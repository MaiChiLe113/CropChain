/**
 * - Author: Nguyen Duc Nam 
 * - Student ID: 105544406
 * - File: theme.js
 * - description: Creat a global theme for the application 
 */

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  //Color pallete
  palette: {
    primary: {
      main: "#89B35C",
      dark: "#638F48",
      contrastText: "#FEFAE0",
    },
    secondary: {
      main: "#FEFAE0",
      dark: "#EBE4D0",
      contrastText: "#89B35C",
    },
    info: {
      main: "#386641",
    },
  },
  //text decoration/ types
  typography: {
    fontFamily: `'Gabarito', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
    h1: {
      fontSize: "3rem",
      fontWeight: 400,
      fontFamily: "Covered By Your Grace",
    }, // 48px
    h2: {
      fontSize: "2.25rem",
      fontWeight: 400,
      fontFamily: "Covered By Your Grace",
    }, // 36px
    h3: {
      fontSize: "1.75rem",
      fontWeight: 400,
      fontFamily: "Covered By Your Grace",
    }, // 28px
    h4: { fontSize: "1.25rem", fontWeight: 500 }, // 20px
    h5: { fontSize: "1rem", fontWeight: 400 }, // 16px
    h6: { fontSize: "0.75rem", fontWeight: 300 }, // 12px
    body1: { fontSize: "1rem", fontWeight: 400 }, // 16px
    body2: { fontSize: "0.875rem", fontWeight: 400 }, // 14px
    caption: { fontSize: "0.75rem", fontWeight: 300 }, // 12px
  },
  //color overrides
  components: {
    MuiTypography: {
      styleOverrides: {
        root: { color: "#404A45" },
        h4: { color: "#386641" },
        h5: { color: "#404A45" },
        h6: { color: "#89B35C" },
      },
    },
    //paper overrides
    MuiPaper: {
      styleOverrides: {
        root: {
          padding: 10,
          borderRadius: 10,
          boxShadow: "0 10px 20px rgba(22, 27, 23, 0.15)",
          flexGrow: 1,
          backgroundColor: (theme) =>
            theme.palette.mode === "dark" ? "#1A2027" : "#fafafa",
          margin: "auto",
        },
      },
    },
    //button style overrides
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        variant: "contained",
      },
      styleOverrides: {
        root: {
          width: "100%",
          borderRadius: 15,
          textTransform: "none",
          textAlign: "center",
          padding: "6px 16px",
        },
      },
    },
    //tabs and tab on navbar
    MuiTabs: {
      styleOverrides: {
        indicator: {
          color: "#FEFAE0",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          color: "#FEFAE0",
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: 5,
          textTransform: "none",
          textAlign: "center",
          padding: "6px 16px",

          "&.Mui-selected": {
            backgroundColor: "#386641",
            color: "#FEFAE0",
          },
          "&.Mui-selected:hover": {
            backgroundColor: "#35543c",
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 15,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        size: "medium",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "15px",
          },
        },
      },
    },
  },
});

export default theme;
