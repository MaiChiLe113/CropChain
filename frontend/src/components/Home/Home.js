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

import iconitem1 from "../../images/Homeicon1.png";
import iconitem2 from "../../images/Homeicon2.png";
import iconitem3 from "../../images/Homeicon3.png";

import image7 from "../../images/homeimg7.jpg";
import image2 from "../../images/homeimg2.jpg";
import tick_icon from "../../images/Tickiconhome.jpg";
import brocoli from "../../images/broccoli_icon_home.png";

import "./Home.css";

const Item = styled(Paper)(({ theme }) => ({
padding: theme.spacing(1),
textAlign: 'center',
  }),
);
const Home = () => {
    const isMatch = useMediaQuery(theme.breakpoints.down("md"));
    
  return (
<Container style ={{ width: '100vw', alignItems: 'center', justifyContent: 'center',left:'0', margin:0 }}>
    <head>
    <link href='https://fonts.googleapis.com/css?family=Covered By Your Grace' rel='stylesheet'></link>
    <link href='https://fonts.googleapis.com/css?family=Gabarito' rel='stylesheet'></link>
    </head>
      {/* Page 1 */}
  <Box sx={{ flexGrow: 1 }}>
<section >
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

{/* Page 2 */}
<section style={{ position: 'relative'}}>
  <div class="textbox2">
      <Grid item xl={12}>
    <Typography variant="h2" sx={{ fontFamily: 'Covered By Your Grace',color:'#386641' }}>
    About Cropchain
    </Typography>
      </Grid>
      <Grid ixs={12} sm={4} md={4} lg={4} xl={4} >
    <div style={{width: '70vw'} }>
    <h3>CropChain is a project developed by using blockchain-based traceability system that lets consumers and stakeholders track the full journey of agricultural products — from seed to shelf. Every step is securely recorded and accessible through a simple QR code scan.</h3>
    </div>
    </Grid>
  </div>
</section>

{/* Page 3 */}
<section style={{ position: 'relative'}}>
    <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>How Does It Work?</div>

    <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',  wordWrap: 'break-word', marginBottom:'3%'}}>The journey of your veggies in just 3 simple steps</div>


<Grid container spacing={3} sx={{ marginTop: '20px', marginBottom: '20px', alignItems: 'center', justifyContent: 'center' }}>

<Grid item xs={4}  >
  <Item>
<div style={{width: '100%', height: '100%', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} > 
    <div style={{width: '20vw', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Collect</div>
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>Key data is gathered directly from farms — including harvesting time, location, and production methods</div>
    </div>
    <img src={iconitem1}/>
</div>
</Item>
</Grid>

      <Grid item xs={12} sm={4} md={4} lg={4} xl={4} >
        <Item>
<div style={{width: '100%', height: '100%', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} xs={12} sm={12} md={4} lg={4} > 
    <div style={{width: '20vw', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Record</div>
      
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>This information is securely verified and stored on the blockchain, ensuring transparency and trust</div>
    </div>
    <img src={iconitem2}/>
</div>
</Item>
</Grid>
      <Grid item xs={12} sm={4} md={4} lg={4} xl={4}> 
        <Item>
<div style={{width: '100%', height: '100%', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} > 
    <div style={{width: '22vw', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Scan&Buy</div>
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>Customers can scan the product's unique QR code to view its full origin and supply chain journey in real time and buy</div>
    </div>
    <img src={iconitem3}/>
</div>
        </Item>
      </Grid>
</Grid>
</section>



{/* Page 5 */}
{/* 
<div style={{width: '100%', height: '100%', position: 'relative', overflow: 'hidden'}}>
    <div style={{width: 630, padding: 45, left: 730, top: 39, position: 'absolute', borderRadius: 20, outline: '2px #386641 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex'}}>
        <div style={{width: 435, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>For Businesses</div>
            <div style={{alignSelf: 'stretch', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Empower your brand with trust</div>
        </div>
        <div style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Manage your agricultural supply chain with ease.</div>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Join the CropChain network in just a few steps.</div>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Create crop profiles and organize data securely on the blockchain.</div>
        </div>
        <div style={{width: 340, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <div data-property-1="Frame 15" style={{paddingLeft: 40, paddingRight: 40, paddingTop: 30, paddingBottom: 30, background: '#89B35C', borderRadius: 40, justifyContent: 'center', alignItems: 'center', gap: 24, display: 'inline-flex'}}>
                <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Create Business Account</div>
            </div>
            <div style={{alignSelf: 'stretch', opacity: 0.60, textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Already have an account?</div>
            <div data-property-1="Frame 15" style={{width: 148, paddingLeft: 40, paddingRight: 40, paddingTop: 30, paddingBottom: 30, background: '#FEFAE0', borderRadius: 40, justifyContent: 'flex-start', alignItems: 'center', gap: 24, display: 'inline-flex'}}>
                <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Log In</div>
            </div>
        </div>
    </div>
    <div style={{width: 630, height: 636, padding: 45, left: 80, top: 39, position: 'absolute', borderRadius: 20, outline: '2px #89B35C solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex'}}>
        <div style={{width: 435, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>For Customers</div>
            <div style={{alignSelf: 'stretch', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Know what you eat</div>
        </div>
        <div style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Scan the QR code on any product.</div>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Explore its origin, cultivation process, and journey.</div>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Make smarter, more confident choices with verified info.</div>
        </div>
        <div style={{width: 340, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <div data-property-1="Frame 15" style={{paddingLeft: 40, paddingRight: 40, paddingTop: 30, paddingBottom: 30, background: '#89B35C', borderRadius: 40, justifyContent: 'center', alignItems: 'center', gap: 24, display: 'inline-flex'}}>
                <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Try CropChain Now </div>
            </div>
        </div>
    </div>
</div> */}



</Container>


  );
};

export default Home;
