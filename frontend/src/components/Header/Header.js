import React, { useState } from "react";
import logo from '../../images/Logo_1.png';
import {
  AppBar,
  Button,
  Tab,
  Tabs,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import DrawerComp from "./Drawer";
const Header = () => {
  const [value, setValue] = useState();
  const theme = useTheme();
  console.log(theme);
  const isMatch = useMediaQuery(theme.breakpoints.down("md"));
  console.log(isMatch);


  return (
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
                <Tab label="Home" />
                <Tab label="About Us" />
                <Tab label="Trace Products" />
                <Tab label="Market" />
              </Tabs>

              <Button sx={{ marginLeft: "10px", width: "45px" }} variant="contained" color="secondary">
                SignUp
              </Button>

              <Button sx={{ marginLeft: "10px", width: "45px" }} variant="contained">
                Login
              </Button>

            </>
          )}
        </Toolbar>
      </AppBar>
    </React.Fragment>
  );
};

export default Header;