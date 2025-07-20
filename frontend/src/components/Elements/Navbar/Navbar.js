/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Navbar.js
 * - Description: Navigation bar
 */
import React from "react";
import theme from "../../../theme.js";
import Box from "@mui/material/Box";
import DrawerComp from "./Drawer.js";
import { NavLink } from "react-router-dom";
import logo from "../../../images/Logo_1.png";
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
  const LinkStyles = ({ isActive }) => ({
    background: isActive ? "#89B35C" : "transparent",
    borderRadius: 5,
  });

  const isMatch = useMediaQuery(theme.breakpoints.down("lg"));
  const { handleProtectedNav, AlertSnackbars } = useProtectedNavAlert(user);
  const role = localStorage.getItem("userRole");


  return (
    <>
      <AppBar position="static" color="info" sx={{ borderRadius: 0, width: "100%" }}>
        <Toolbar>
          <img src={logo} alt="CropChain logo" style={{ width: 150, height: "auto" }} />
          {isMatch ? (
            <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
              {user ? (
                <>
                  <Button
                    sx={{ ":hover": { textDecoration: "underline" }, width: "auto" }}
                    variant="text"
                    title={user}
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
            <>
              <Box sx={{ ml: 4 }}>
                <Tabs>
                  <NavLink to="/" style={LinkStyles}>
                    <Tab label="Home" />
                  </NavLink>
                  <NavLink to="/about" style={LinkStyles}>
                    <Tab label="About Us" />
                  </NavLink>
                  <NavLink to="/trace" style={LinkStyles}>
                    <Tab label="Trace Products" />
                  </NavLink>
                  <NavLink to="/market" style={LinkStyles}>
                    <Tab label="Market" />
                  </NavLink>
                  <NavLink to="/blog" style={LinkStyles}>
                    <Tab label="Blog" />
                  </NavLink>
                  <NavLink to="/history" style={LinkStyles} onClick={(e) => handleProtectedNav(e)}>
                    <Tab label="History" />
                  </NavLink>
                  {role === "merchant" && (
                  <NavLink to="/manage-shop" style={LinkStyles} onClick={(e) => handleProtectedNav(e)}>
                    <Tab label="Manage" />
                  </NavLink>)}
                </Tabs>
              </Box>

              <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
                {user ? (
                  <>
                    <Button
                      sx={{ ":hover": { textDecoration: "underline" }, width: "auto" }}
                      variant="text"
                      title={user}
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

      {AlertSnackbars}
    </>
  );
}
