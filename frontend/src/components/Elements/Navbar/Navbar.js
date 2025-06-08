/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Navbar.js
 * - Description: Navigation bar
 */
import React from "react";
import theme from "../../../theme.js"; //custom MUI theme
import Box from "@mui/material/Box";
import DrawerComp from "./Drawer.js"; // responsive drawer component
import { NavLink } from "react-router-dom";

import logo from "../../../images/Logo_1.png"; //web logo
import {
  AppBar,
  Button,
  Tab,
  Tabs,
  Toolbar,
  useMediaQuery,
} from "@mui/material";
import { useProtectedNavAlert } from "./ProtectedNavAlert";

export default function Header({ user, onLogout }) {
  //custom syling for active tab, from NavLink
  const LinkStyles = ({ isActive }) => {
    return {
      background: isActive ? "#89B35C" : "transparent",
      borderRadius: 5,
    };
  };

  //bool value fo isMatch, depending on screen width
  const isMatch = useMediaQuery(theme.breakpoints.down("lg"));

  // Snackbar state
  const [openWarning, setOpenWarning] = React.useState(false);

  const { handleProtectedNav, AlertSnackbar } = useProtectedNavAlert(user);

  return (
    <>
      {/* container for the whole navigation bar */}
      <AppBar
        position="static"
        color="info"
        sx={{ borderRadius: 0, width: "100%" }}
      >
        <Toolbar>
          <img
            src={logo}
            alt="CropChain logo"
            style={{ width: 150, height: "auto" }}
          />
          {isMatch ? (
            <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
              {user ? (
                <>
                  <Button
                    sx={{
                      ":hover": { textDecoration: "underline" },
                      width: "auto",
                    }}
                    variant="text"
                  >
                    {user.length > 12 ? user.slice(0, 12) + "..." : user}
                  </Button>
                  <Button
                    sx={{ width: "auto" }}
                    color="secondary"
                    variant="contained"
                    onClick={onLogout}
                  >
                    Log Out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                      sx={{ width: "auto", color: "#FEFAE0" }}
                      component={NavLink}
                      to="/login"
                    >
                      Log In
                  </Button>
                  <Button
                    sx={{ width: "auto", color: "#89B35C" }}
                    color="secondary"
                    component={NavLink}
                    to="/signup"
                  >
                    Sign Up
                  </Button>
                </>
              )}
              <DrawerComp user={user} />
            </Box>
          ) : (
            //isMatch === false -> render computer layout
            <>
              <Box sx={{ ml: 4 }}>
                <Tabs>
                  <NavLink to="/" style={LinkStyles}>
                    <Tab label="Home" value="1" />
                  </NavLink>
                  <NavLink to="/About" style={LinkStyles}>
                    <Tab label="About Us" value="2" />
                  </NavLink>
                  <NavLink to="/Trace" style={LinkStyles}>
                    <Tab label="Trace Products" value="3" />
                  </NavLink>
                  <NavLink to="/market" style={LinkStyles}>
                    <Tab label="Market" value="4" />
                  </NavLink>
                  <NavLink
                    to="/wallet"
                    style={LinkStyles}
                    onClick={(e) => handleProtectedNav(e, "/wallet")}
                  >
                    <Tab label="Wallet" value="4" />
                  </NavLink>
                  <NavLink
                    to="/manage-shop"
                    style={LinkStyles}
                    onClick={(e) => handleProtectedNav(e, "/manage-shop")}
                  >
                    <Tab label="Manage" value="4" />
                  </NavLink>
                </Tabs>
              </Box>

              {/* Box container for Sign In, Sign Up buttons */}
              <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
                {user ? (
                  <>
                    <Button
                      sx={{
                        ":hover": { textDecoration: "underline" },
                        width: "auto",
                      }}
                      variant="text"
                    >
                      {user.length > 12 ? user.slice(0, 12) + "..." : user}
                    </Button>
                    <Button
                      sx={{ width: "auto" }}
                      color="secondary"
                      variant="contained"
                      onClick={onLogout}
                    >
                      Log Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      sx={{ width: "auto", color: "#FEFAE0" }}
                      component={NavLink}
                      to="/login"
                    >
                      Log In
                    </Button>
                    <Button
                      sx={{ width: "auto", color: "#89B35C" }}
                      color="secondary"
                      component={NavLink}
                      to="/signup"
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </Box>
            </>
          )}
        </Toolbar>
      </AppBar>
      {AlertSnackbar}
    </>
  );
}
