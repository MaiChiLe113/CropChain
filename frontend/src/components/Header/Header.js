import React from "react";
import theme from "../../theme.js";
import Box from "@mui/material/Box";
import DrawerComp from "./Drawer";
import { Link } from "react-router-dom";
import logo from "../../images/Logo_1.png";
import {
  AppBar,
  Button,
  Tab,
  Tabs,
  Toolbar,
  useMediaQuery,
} from "@mui/material";

export default function Header() {
  const isMatch = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <AppBar position="static" color="info" sx={{ borderRadius: 0, width: '100vw' }}>
      <Toolbar>
        <img src={logo} alt="CropChain logo" style={{ width: 150 }} />
        {isMatch ? (
          <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
            <Button sx={{ width: "auto" }}>Sign In</Button>
            <Button sx={{ width: "auto" }} color="secondary">
              Sign Up
            </Button>
            <DrawerComp />
          </Box>
        ) : (
          <>
            <Box sx={{ ml: 4 }}>
              <Tabs
              //value={value} onChange={handleChange}
              //aria-label="secondary tabs example"
              >
                <Link to="/home">
                  <Tab label="Home" value="1" />
                </Link>
                <Link to="/about">
                  <Tab label="About Us" value="2" />
                </Link>
                <Link to="/trace">
                  <Tab label="Trace Products" value="3" />
                </Link>
                <Link to="/market">
                  <Tab label="Market" value="4" />
                </Link>
              </Tabs>
            </Box>
            <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
              <Button sx={{ width: "auto" }}>Sign In</Button>
              <Button sx={{ width: "auto" }} color="secondary">
                Sign Up
              </Button>
            </Box>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
