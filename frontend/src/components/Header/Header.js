import './Header.css'
import { Link } from 'react-router-dom';
import React, { Component, useState } from "react";
import logo from '../../images/Logo_1.png';
import {
  AppBar,
  Button,
  Tab,
  Tabs,
  Toolbar,
  useMediaQuery,
  useTheme,
  Typography
} from "@mui/material";

import DrawerComp from "./Drawer";
const Header = () => {
  const [value, setValue] = useState();
  const theme = useTheme();
  console.log(theme);
  const isMatch = useMediaQuery(theme.breakpoints.down("md"));
  console.log(isMatch);


  return (
    <div className='header'>

    <React.Fragment>
      <AppBar sx={{ background: "#386641" }}>
        <Toolbar>
          <img src={logo} alt="logo" style={{ width: "100px" }} />       
          {isMatch ? (
            <>
              <DrawerComp />
            </>
          ) : (
            <>
              <Tabs
              
                sx={{ marginLeft: "auto" }}
                indicatorColor="secondary"
                textColor="inherit"
                value={value}
                onChange={(e, value) => setValue(value)}
              >
                <Link to='/' ><Tab label="Home" /></Link>
                <Link to='/About'><Tab label="About Us"/></Link> 
                <Link to='/Trace'><Tab label="Trace Products" /></Link>
                <Link to='/Market'><Tab label="Market" /></Link>
              </Tabs>

              <Button sx={{ marginLeft: "10px", width: "45px" }} variant="contained" color="secondary">
                SignUp
              </Button>

              <Button sx={{ marginLeft: "10px", width: "45px" }} variant="contained">
                SignIn
              </Button>

            </>
          )}
        </Toolbar>
      </AppBar>
    </React.Fragment>
    </div>
  );
};

export default Header;