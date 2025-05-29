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
<Container style ={{ width: '100vw', alignItems: 'center', justifyContent: 'center' }}>
    <head>
    <link href='https://fonts.googleapis.com/css?family=Covered By Your Grace' rel='stylesheet'></link>
    <link href='https://fonts.googleapis.com/css?family=Gabarito' rel='stylesheet'></link>
    </head>
      {/* Page 1 */}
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
{/* Page 2 */}
<section>
  <div class="textbox2">
      <Grid item xl={12}>
    <Typography variant="h2" sx={{ fontFamily: 'Covered By Your Grace',color:'#386641' }}>
    About Cropchain
    </Typography>
      </Grid>
      <Grid item xs={12} md={8} >
    <h3>CropChain is a project developed by using blockchain-based traceability system that lets consumers and stakeholders track the full journey of agricultural products — from seed to shelf. Every step is securely recorded and accessible through a simple QR code scan.</h3>
    </Grid>
  </div>
</section>
{/* Page 3 */}
<div style={{width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
    <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>How Does It Work?</div>

    <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',  wordWrap: 'break-word', marginBottom:'3%'}}>The journey of your veggies in just 3 simple steps</div>
    </div>
<div style={{width:'100vw', alignItems:'center',justifyContent:'center'}}>
      <Grid container spacing={1} sx={{ marginTop: '20px', marginBottom: '20px', width: '100%' }}>
<Grid item xs={3} >
  <Item>
<div style={{width: '100%', height: '100%', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} > 
    <div style={{width: 280, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Collect</div>
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>Key data is gathered directly from farms — including harvesting time, location, and production methods.</div>
    </div>
    <div className='Homeicon1'></div>
</div>
</Item>
</Grid>

      <Grid item xs={3} >
        <Item>
<div style={{width: '100%', height: '100%', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} xs={12} sm={12} md={4} lg={4} > 
    <div style={{width: 280, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Collect</div>
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>Key data is gathered directly from farms — including harvesting time, location, and production methods.</div>
    </div>
    <div className='Homeicon1'></div>
</div>
</Item>
</Grid>
      <Grid item xs={3} >
        <Item>
<div style={{width: '100%', height: '100%', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} xs={12} sm={12} md={4} lg={4} > 
    <div style={{width: 280, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Collect</div>
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>Key data is gathered directly from farms — including harvesting time, location, and production methods.</div>
    </div>
    <div className='Homeicon1'></div>
</div>
</Item>
</Grid>
</Grid>
</div>

{/* Page 4 */}

<div style={{marginTop:'7%',height: '120%', position: 'relative'}}>
    <div style={{width: '130vw', height:'80vh', left: '-5vw', top: 65, position: 'absolute', background: '#89B35C'}}/>
    <img style={{width: '34vw', height: '46vh', left:'5vw', top: 0, position: 'absolute', borderRadius: 20}} src= {image7}/>
    <img style={{width: '34vw', height: '46vh', left:'5vw', top: '48vh', position: 'absolute', borderRadius: 20}} src={image2} />
    <div style={{width: '48vw', left:'30vw', top: 167, position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 40, display: 'inline-flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Let CropChain Help</div>
        <div style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'inline-flex'}}>

                <div style={{width: 45, height: 45, position: 'relative', overflow: 'hidden'}}>
                  <img src = {tick_icon} />
                </div>

                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Contribute to control agricultural product quality.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'inline-flex'}}>
                <div style={{width: 45, height: 45, position: 'relative', overflow: 'hidden'}}>
                    <img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Prevent the risk of fake and illegal agricultural products.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'inline-flex'}}>
                <div style={{width: 45, height: 45, position: 'relative', overflow: 'hidden'}}>
                  <img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Build reputation for brands and businesses.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'inline-flex'}}>
                <div style={{width: 45, height: 45, position: 'relative', overflow: 'hidden'}}>
                  <img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Give customers full access to where, when, and how their food was produced.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'inline-flex'}}>
                <div style={{width: 45, height: 45, position: 'relative', overflow: 'hidden'}}>
                  <img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Build a transparent future for agriculture with secure, traceable data.</div>
            </div>
        </div>
    </div>
    <div style={{width: 210, height: 210, left: '60vw', top: '80vh', position: 'absolute', transform: 'rotate(-5deg)', transformOrigin: 'top left'}}>
        <img src ={brocoli}/>
    </div>
</div>


{/* Page 5 */}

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
</div>



</Container>


  );
};

export default Home;
