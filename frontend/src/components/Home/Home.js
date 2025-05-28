import { Link } from "react-router-dom";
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

import "./Home.css";


const Home = () => {
  return (
      
<section>
  <div className="cover">
    <div class="cover2">
      <div class="textbox">
        <h1>
        Welcome to CropChain!
        </h1>
        <h3>
          A project using blockchain technology to trace the origin of agricultural products for businesses.
        </h3>
        <Button sx={{ marginLeft: "10px" }} variant="contained">
          Discover Now
        </Button>
      </div>
    </div>
  </div>
</section>




  );
};

export default Home;
