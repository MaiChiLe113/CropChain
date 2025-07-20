/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Drawer.js
 * - Description: drawer component to display navbar in smaller screen size
 */
// this component is used to display a different menu bar for smaller screen size,
// when triggered by a hamburger menu icon will display navigation tab as a
// slide-in menu drawer from the left side of the screen
import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { NavLink } from "react-router-dom";
import { useProtectedNavAlert } from "./ProtectedNavAlert"; 

const pages = [
  { label: "Log In", path: "/login" },
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Trace Products", path: "/trace" },
  { label: "Market", path: "/market" },
  { label: "Blog", path: "/blog" },
  { label: "History", path: "/history", protected: true },
  { label: "Manage", path: "/manage-shop", protected: true },
]; //array of availbable pages

const DrawerComp = ({ user }) => {
  //state management, useState(true) -> open
  //use setOpenDrawer method to chainge the value of openDrawer
  const [openDrawer, setOpenDrawer] = useState(false);

  const { handleProtectedNav, AlertSnackbar } = useProtectedNavAlert(user);

  return (
    <React.Fragment>
      <Drawer
        anchor="left" //left side of screen
        open={openDrawer} //component is controlled by state, openDrawer === true -> open
        onClose={() => setOpenDrawer(false)} //close the drawer when clicked outside range
      >
        <List>
          {pages.map((page, index) => (
            // render a clickable (listItemButton) for each page
            <ListItemButton
              key={index}
              component={NavLink}
              to={page.path}
              onClick={(e) => {
                if (page.protected) {
                  handleProtectedNav(e, page.path);
                }
                setOpenDrawer(false);
              }}
            >
              <ListItemText primary={page.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      {AlertSnackbar}
      {/* hamburger menu button */}
      <IconButton // toggle the state of openDrawer when clicked
        sx={{ color: "#FEFAE0", marginLeft: "auto" }}
        onClick={() => setOpenDrawer(!openDrawer)}
      >
        <MenuIcon color="#FEFAE0" />
      </IconButton>
    </React.Fragment>
  );
};

export default DrawerComp;
