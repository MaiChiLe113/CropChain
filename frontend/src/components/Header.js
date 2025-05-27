import React from "react";
//import {ThemeProvider} from "@mui/material/styles";
import theme from "../theme.js";
import Box from "@mui/material/Box";
import DrawerComp from "./Drawer";

import logo from "../images/Logo_1.png";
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
  console.log(isMatch);
import DrawerComp from "./Drawer";
const Header = () => {
const [value, setValue] = useState();
  //const root = ReactDOM.createRoot(document.getElementById('root'));
  

const theme = useTheme();
console.log(theme);
const isMatch = useMediaQuery(theme.breakpoints.down("md"));
console.log(isMatch);

  return (
    <AppBar position="static" color="info" sx={{ borderRadius: 0 }}>
      <Toolbar>
        <img src={logo} alt="CropChain logo" style={{ width: 150 }} />
        {isMatch ? (
          <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
          <Button sx={{ width: "auto" }}>
                Sign In
              </Button>
              <Button sx={{ width: "auto" }} color="secondary">
                Sign Up
              </Button>
            <DrawerComp/>
          </Box>
        ) : (
          <>
            <Box sx={{ ml: 4 }}>
              <Tabs
              //value={value} onChange={handleChange}
              //aria-label="secondary tabs example"
              >
                <Tab label="Home" value="1" />
                <Tab label="About Us" value="2" />
                <Tab label="Trace Products" value="3" />
                <Tab label="Market" value="3" />
                <Tab label="Wallet" value="3" />
              </Tabs>
            </Box>
            <Box sx={{ display: "flex", ml: "auto", gap: 1 }}>
              <Button sx={{ width: "auto" }}>
                Sign In
              </Button>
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
}