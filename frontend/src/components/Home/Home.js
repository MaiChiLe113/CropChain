import {
  AppBar,
  Button,
  Tab,
  Tabs,
  Toolbar,
  useMediaQuery,
  Typography,
  useTheme,
} from "@mui/material";
import theme from "../../theme.js";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';

import iconitem1 from "../../images/Homeicon1.png";
import iconitem2 from "../../images/Homeicon2.png";
import iconitem3 from "../../images/Homeicon3.png";
import background from "../../images/homeimg1.jpg";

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
<>
    <head>
    <link href='https://fonts.googleapis.com/css?family=Covered By Your Grace' rel='stylesheet'></link>
    <link href='https://fonts.googleapis.com/css?family=Gabarito' rel='stylesheet'></link>
    </head>
      {/* Page 1 */}
<section style={{width: '100%', height: '100vh'}}>
<div style={{width: '100%', height: '100%', position: 'relative'}}>
    <img style={{width: '100vw', height: '88vh', left: 0, top: 0, position: 'absolute'}} src={background}/>
    <div style={{width: '100vw', height: '88vh', left: 0, top: 0, position: 'absolute', background: 'rgba(31, 30, 23, 0.60)'}} />
    <div style={{width: '53vw', left:'10vw', top:'15vh', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex'}}>

        <div style={{width: '53vw', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 76, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Welcome To CropChain!</div>
        <div style={{width:'53vw', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 26, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>A project using blockchain technology to trace the origin of agricultural products for businesses.</div>
        <div data-property-1="Frame 15" style={{paddingLeft: 40, paddingRight: 40, paddingTop: 30, paddingBottom: 30, background: '#89B35C', borderRadius: 40, justifyContent: 'center', alignItems: 'center', gap: 24, display: 'inline-flex'}}>
            <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Discover Now</div>
        </div>
    </div>
</div>
</section>

{/* Page 2 */}
<section style={{width: '100%', height: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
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

    <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>How Does It Work?</div>

    <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',  wordWrap: 'break-word', marginBottom:'3%'}}>The journey of your veggies in just 3 simple steps</div>


<Grid container spacing={1} sx={{ marginTop: '20px', marginBottom: '20px', alignItems: 'center', justifyContent: 'center' }}>

<Grid item xs={12} md={4} lg={4} xl={4} >
  <Item>
<div style={{width: '400px', height: '520px', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} > 
    <div style={{height:'30vh', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Collect</div>
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>Key data is gathered directly from farms — including harvesting time, location, and production methods</div>
    </div>
    <img src={iconitem1}/>
</div>
</Item>
</Grid>

      <Grid item xs={12} sm={4} md={4} lg={4} xl={4} >
        <Item>
<div style={{width: '400px', height: '520px', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} xs={12} sm={12} md={4} lg={4} > 
    <div style={{height:'30vh', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Record</div>
      
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>This information is securely verified and stored on the blockchain, ensuring transparency and trust</div>
    </div>
    <img src={iconitem2}/>
</div>
</Item>
</Grid>
      <Grid item xs={12} sm={4} md={4} lg={4} xl={4}> 
        <Item>
<div style={{ width: '400px', height: '520px', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} > 
    <div style={{width: '400px', height: '520px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Scan&Buy</div>
        <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word', marginLeft:'25px',marginRight:'25px'}}>Customers can scan the product's unique QR code to view its full origin and supply chain journey in real time and buy</div>
    </div>
    <img src={iconitem3}/>
</div>
        </Item>
      </Grid>
</Grid>

<div style={{height: '100px', width: '100%'}}></div> 




<div style={{height: '100px', width: '100%'}}></div> 
{/* Page 5 */}
<section style={{width: '100%', height: '100vh', display: 'flex'}}>
<div style={{width: '100vw',display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around'}}>
<div style={{width: '100%', height: '100%', position: 'relative'}}>
    <div style={{width: '40vw', height:'700px', padding: 45, left: '50vw', position: 'absolute', borderRadius: 20, outline: '2px #386641 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex'}}>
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
            <Button sx={{ width: "auto" }}>Create Business Account</Button>
            <div style={{alignSelf: 'stretch', opacity: 0.60, textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Already have an account?</div>
              <Button sx={{ width: "auto" }} color="secondary">
                Sign In
              </Button>
        </div>
    </div>
    <div style={{width: '40vw', height:'700px', padding: 45, left: '5vw', position: 'absolute', borderRadius: 20, outline: '2px #89B35C solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex'}}>
        <div style={{width: 435, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>For Customers</div>
            <div style={{alignSelf: 'stretch', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Know what you eat</div>
        </div>
        <div style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 14, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Scan the QR code on any product.</div>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 14, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Explore its origin, cultivation process, and journey.</div>
            <div style={{alignSelf: 'stretch', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontSize: 14, fontFamily: 'Gabarito', fontWeight: '400',   wordWrap: 'break-word'}}>Make smarter, more confident choices with verified info.</div>
        </div>
        <div style={{width: 340, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <Button sx={{ width: "auto" }}>Try CropChain Now</Button>
        </div>
    </div>
</div>
</div>
</section>


{/* Page 4 */}


<div style={{marginTop:'7%',height: '120%', position: 'relative'}}>
    <div style={{width: '120vw', height:'80vh', left: 0, top: '8vh', position: 'absolute', background: '#89B35C'}} />
    <img style={{width: '34vw', height: '46vh', left:0, top: 0, position: 'absolute', borderRadius: 20}} src= {image7}/>
    <img style={{width: '34vw', height: '46vh', left:0, top: '48vh', position: 'absolute', borderRadius: 20}} src={image2} />
    <div style={{width: '48vw', left:'50vw', top: '13vh', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 40, display: 'inline-flex'}}>
        <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 50, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Let CropChain Help</div>
        <div style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>

                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
<img src = {tick_icon} />
                </div>

                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Contribute to control agricultural product quality.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
<img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Prevent the risk of fake and illegal agricultural products.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
<img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Build reputation for brands and businesses.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
<img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Give customers full access to where, when, and how their food was produced.</div>
            </div>
            <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
<img src = {tick_icon} />
                </div>
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Build a transparent future for agriculture with secure, traceable data.</div>
            </div>
        </div>
    </div>
    <div style={{width: 210, height: 210, left: '90vw', top: '80vh', position: 'absolute', transform: 'rotate(-5deg)', transformOrigin: 'top left'}}>
        <img src ={brocoli}/>
    </div>
</div>

</>


  );
};

export default Home;
