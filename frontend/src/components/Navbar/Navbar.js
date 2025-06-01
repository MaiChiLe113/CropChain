import React from "react";
import theme from "../../theme.js";     //custom MUI theme
import Box from "@mui/material/Box";
import DrawerComp from "./Drawer";      //responsive drawe component
import { NavLink, Routes, Route } from "react-router-dom";
import Login from "../Login/login";

import logo from "../../images/Logo_1.png";   //web logo
import {
  AppBar,
  Button,
  Tab,
  Tabs,
  Toolbar,
  useMediaQuery,
} from "@mui/material";

export default function Header() {

  //custom syling for active tab, from NavLink
  const LinkStyles = ({isActive}) => {
    return {
    background: isActive ? '#89B35C' : 'transparent',
    borderRadius: 5,
    }
  }

  //bool value fo isMatch, depending on screen width
  const isMatch = useMediaQuery(theme.breakpoints.down("md"));

  return (
    //container for the whole navigation bar
    <AppBar position="static" color="info" sx={{ borderRadius: 0, width: '100vw' }}>    
      <Toolbar>
        <img src={logo} alt="CropChain logo" style={{ width: 150 }} />    
        {/* Condtionally rendering based on screen size */}
        {isMatch ? (        //isMatch === true -> moblie layout -> use drawer
          //Box container for Sign in, Sign up buttons and hamburger icon.
          <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>    
            <Button sx={{ width: "auto" }}>Sign In</Button>
            <Button sx={{ width: "auto" }} color="secondary">Sign Up</Button>
            {/* rendering the drawer component */}
            <DrawerComp />  
          </Box>
        ) : (             //isMatch === false -> render computer layout
          <>
            <Tabs>
                {/* each tab wrapped in NavLink -> navigation without reloading the page  */}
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
            </Tabs>

            {/* Box container for Sign In, Sign Up buttons */}
            <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
              <Button sx={{ width: "auto" }}><a href="../Login/login.js" style={{textDecoration:'none', color:'#FEFAE0'}}>Sign In</a></Button>
              <Button sx={{ width: "auto" }} color="secondary">Sign Up</Button>
              <Routes>
                <Route path="/login" element={<Login />} />
              </Routes>
            </Box>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

{/* <ul>
  <li>
    <NavLink to="/" style={LinkStyles}>Home</NavLink>
  </li>
  <li>
    <NavLink to="/about" style={LinkStyles}>About Us</NavLink>
  </li>
  <li>
    <NavLink to="/Trace" style={LinkStyles}>Trace Producrs</NavLink>
  </li>
  <li>
    <NavLink to="/" style={LinkStyles}>Home</NavLink>
  </li>                                        
</ul> */}