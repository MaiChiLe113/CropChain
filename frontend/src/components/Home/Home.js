import { Link } from "react-router-dom";
import {
  AppBar,
  Button,
  Tab,
  Tabs,
  Toolbar,
  useMediaQuery,
  Typography,
  useTheme,
  Container,
} from "@mui/material";
import theme from "../../theme.js";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';

import "./Home.css";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));
const Home = () => {
    const isMatch = useMediaQuery(theme.breakpoints.down("md"));
    
  return (
<Container>

    <head>
    <link href='https://fonts.googleapis.com/css?family=Covered By Your Grace' rel='stylesheet'></link>
    <link href='https://fonts.googleapis.com/css?family=Gabarito' rel='stylesheet'></link>
    </head>
      
  <Box sx={{ flexGrow: 1 }}>
<section>
  <div className="cover">
    <div class="cover2">
      <div class="textbox">
        <Typography variant="h1" sx={{ fontFamily: 'Covered By Your Grace' }}>
        Welcome to CropChain!
        </Typography>
        <h3>
          A project using blockchain technology to trace the origin of agricultural products for businesses.
        </h3>
        <Button sx={{ marginLeft: "10px", width:'150px', }} variant="contained">
          Discover Now
        </Button>
      </div>
    </div>
  </div>
</section>
</Box>

  <Box sx={{ flexGrow: 1 }}>
<section>
  <div class="img0"></div>
  <div class="img1"></div>
  <div class="img2"></div>
  <div class="textbox2">
    <h2>About Cropchain</h2>
    <h3>CropChain is a project developed by using blockchain-based traceability system that lets consumers and stakeholders track the full journey of agricultural products — from seed to shelf. Every step is securely recorded and accessible through a simple QR code scan.</h3>
  </div>
</section>
</Box>

  <Box sx={{ flexGrow: 1 }} className="box3">
  <div class="textbox3">
    <h2>How does it work</h2>
    <h3>The journey of your veggies in just 3 simple steps</h3>
  </div>
  </Box>

  <Box sx={{ flexGrow: 1 }}>
    <div class="row">
      <Grid container spacing={2}>
      <Grid item xs={12} md={4} >
      <Item><h1>Collect</h1>

      </Item>
      </Grid>
      <Grid item xs={12} md={4} >
      <Item>Record
      </Item>
      </Grid>
      <Grid item xs={12} md={4} >
      <Item>Scan & Buy
      </Item>
      </Grid>
      </Grid>
    </div>
</Box>

  <Box sx={{ flexGrow: 1 }}>
<section>
  <div class="textbox4">
    <h2>Let CropChain Help</h2>
    <ul>
      <li></li>
    </ul>
  </div>
</section>
</Box>
  <Box sx={{ flexGrow: 1 }}>
<section>
  <div class="left">
    <h2>For Customer</h2>
  </div>



  <div class="right">
    <h2>For businesses</h2>
  </div>
</section>
</Box>


</Container>


  );
};

export default Home;
