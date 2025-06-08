/**
 * - Author: Nguyen Thanh Tai
 * - Student ID: 104808635
 * - File: index.js
 * - description: js entry point
 */
import {ThemeProvider} from "@mui/material/styles";
import theme from "./theme";
import App from "./App";
import React from "react";
import ReactDOM from "react-dom/client";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <ThemeProvider theme={theme}>   
    {/* for our customized styling */}
    <BrowserRouter>
    {/* Routing between pages */}
      <App/>
    </BrowserRouter>
  </ThemeProvider>
</React.StrictMode>
);

reportWebVitals();