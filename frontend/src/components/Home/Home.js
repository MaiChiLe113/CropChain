import {
  Button,
  Typography,
} from "@mui/material";
import theme from "../../theme.js";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';

import iconitem1 from "../../images/Homeicon1.png";
import iconitem2 from "../../images/Homeicon2.png";
import iconitem3 from "../../images/Homeicon3.png";
import background from "../../images/homeimg1.png";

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
    
  return (
    <body style={{overflowX: 'hidden'}}>

      {/* Page 1 */}
      {/* Landing page/hero */}
      <section style={{width: '100%', height: '100vh'}}>    
        <div style={{width: '100%', height: '100%', position: 'relative'}}>

            <Grid container spacing={2} style={{background:'transparent', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}>
              <Grid item xs={12}>
                {/* Hero background stored in grid item */}
                <Item><img alt="img" src={background}/></Item>
              </Grid>
            </Grid>

            {/* Introduction */}
            <div style={{width: '53vw', left:'10vw', top:'15vh', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex'}}>
                <div style={{width: '53vw', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 76, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Welcome To CropChain!</div>
                <div style={{width:'53vw', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 26, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>A project using blockchain technology to trace the origin of agricultural products for businesses.</div>
                {/* Fake button "Discover now" */}
                <div data-property-1="Frame 15" style={{paddingLeft: 40, paddingRight: 40, paddingTop: 30, paddingBottom: 30, background: '#89B35C', borderRadius: 40, justifyContent: 'center', alignItems: 'center', gap: 24, display: 'inline-flex'}}>
                  <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Discover Now</div>
                </div>
            </div>
        </div>
      </section>

      {/* Page 2 */}
      {/* Short description */}
      <section style={{width: '100%', height: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
        <div class="textbox2">
          <Grid item xl={12}>
            <Typography variant="h2" sx={{ fontFamily: 'Covered By Your Grace',color:'#386641' }}>About Cropchain</Typography>
          </Grid>
          <Grid ixs={12} sm={4} md={4} lg={4} xl={4} >
            <div style={{width: '70vw'} }>
            <h3>CropChain is a project developed by using blockchain-based traceability system that lets consumers and stakeholders track the full journey of agricultural products — from seed to shelf. Every step is securely recorded and accessible through a simple QR code scan.</h3>
          </div>
          </Grid>
        </div>
      </section>


      {/* Page 3 */}
      {/* description about veggies journey, contain title, short description and 3 cards */}
      <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>How Does It Work?</div>
    
      <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',  wordWrap: 'break-word', marginBottom:'3%'}}>The journey of your veggies in just 3 simple steps</div>

      {/* Grid containing journey cards */}
      <Grid container spacing={1} sx={{ marginTop: '20px', marginBottom: '20px', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* First item - collect */}
        <Grid item xs={12} md={4} lg={4} xl={4} >
          <Item>
            <div style={{width: '400px', height: '520px', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} > 
              <div style={{height:'30vh', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
                <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Collect</div>
                <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>Key data is gathered directly from farms — including harvesting time, location, and production methods</div>
              </div>
              <img src={iconitem1} alt="img"/>
            </div>
          </Item>
        </Grid>

        {/* Second item - record */}
        <Grid item xs={12} sm={4} md={4} lg={4} xl={4} >
          <Item>
            <div style={{width: '400px', height: '520px', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} xs={12} sm={12} md={4} lg={4} > 
              <div style={{height:'30vh', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
                <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Record</div>
                <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word'}}>This information is securely verified and stored on the blockchain, ensuring transparency and trust</div>
              </div>
              <img src={iconitem2} alt="img"/>
            </div>
          </Item>
        </Grid>

        {/* Third item - scan & buy */}
        <Grid item xs={12} sm={4} md={4} lg={4} xl={4}> 
          <Item>
            <div style={{ width: '400px', height: '520px', padding: 45, background: '#FEFAE0', borderRadius: 20, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 46, display: 'inline-flex'}} > 
              <div style={{width: '400px', height: '520px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 30, display: 'flex'}}>
                <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Scan&Buy</div>
                <div style={{alignSelf: 'stretch', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#404A45', fontFamily: 'Gabarito', fontWeight: '500', wordWrap: 'break-word', marginLeft:'25px',marginRight:'25px'}}>Customers can scan the product's unique QR code to view its full origin and supply chain journey in real time and buy</div>
              </div>
              <img src={iconitem3} alt="img"/>
            </div>
          </Item>
        </Grid>

      </Grid>
      {/* spacing between pages */}
      <div style={{height: '100px', width: '100%'}}></div> 

      {/* Page 4 */}
      {/* Containing 2 cards: for businesses and for customer */}
      
      <div style={{ width: '100%', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '5vh', marginBottom: '5vh' }}>
        
        <Grid container spacing={2} justifyContent="center" alignItems="stretch" sx={{ maxWidth: '1300px' }}>
          
          {/* First item - For Businesses */}
          <Grid item xs={12} md={6}>
            <Item sx={{width:'530px',height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', border: '2px solid #386641', borderRadius: 2, position: 'relative', p: 4 }}>
              {/* Title */}
              <Typography variant="h2" sx={{ fontFamily: 'Covered By Your Grace', color: '#386641', mb: 1, textAlign: 'left' }}>
                For Businesses
              </Typography>
              {/*Short description*/}
              <Typography variant="h4" sx={{ color: '#89B35C', fontFamily: 'Gabarito', mb: 2, textAlign: 'left' }}>
                Empower your brand with trust
              </Typography>
              {/* list of benefits */}
              <ul style={{ color: '#404A45', fontSize: 22, fontFamily: 'Gabarito', marginBottom: 24, paddingLeft: 20, textAlign: 'left' }}>
                <li>Manage your agricultural supply chain with ease.</li>
                <li>Join the CropChain network in just a few steps.</li>
                <li>Create crop profiles and organize data securely on the blockchain.</li>
              </ul>
              {/* Create account button */}
              <Button variant="contained" sx={{ mb: 1, background: '#386641', color: '#FEFAE0', fontFamily: 'Gabarito' }}>
                Create Business Account
              </Button>
              <Typography sx={{ opacity: 0.6, fontSize: 18, fontFamily: 'Gabarito', mt: 1, mb: 1 }}>
                Already have an account?
              </Typography>
              {/* Sign in button */}
              <Button color="secondary" sx={{ fontFamily: 'Gabarito' }}>
                Sign In
              </Button>
            </Item>
          </Grid>

          {/* Second item - For Customers */}
          <Grid item xs={12} md={6}>
            <Item sx={{ width:'530px',height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', border: '2px solid #89B35C', borderRadius: 2, position: 'relative', p: 4 }}>
              {/* Title */}
              <Typography variant="h2" sx={{ fontFamily: 'Covered By Your Grace', color: '#386641', mb: 1, textAlign: 'left' }}>
                For Customers
              </Typography>
              {/*Short description*/}
              <Typography variant="h4" sx={{ color: '#89B35C', fontFamily: 'Gabarito', mb: 2, textAlign: 'left' }}>
                Know what you eat
              </Typography>
              {/* list of benefits */}
              <ul style={{ color: '#404A45', fontSize: 22, fontFamily: 'Gabarito', marginBottom: 24, paddingLeft: 20, textAlign: 'left' }}>
                <li>Scan the QR code on any product.</li>
                <li>Explore its origin, cultivation process, and journey.</li>
                <li>Make smarter, more confident choices with verified info.</li>
              </ul>
              <Button variant="contained" sx={{ background: '#89B35C', color: '#FEFAE0', fontFamily: 'Gabarito' }}>
                Try CropChain Now
              </Button>
            </Item>
          </Grid>
        </Grid>
      </div>



      {/* Page 5 */}
      {/* advantages of using CropChain, contains 2 example pics and 5 points */}

      <div style={{marginTop:'7%',height: '120%', position: 'relative'}}>
        <div style={{width: '100%', height:'80vh', left: 0, top: '8vh', position: 'relative', background: '#89B35C'}} />

          {/* example images */}
          <img alt="img" style={{width: '34vw', height: '46vh', left:'5vw', top: 0, position: 'absolute', borderRadius: 20}} src= {image7}/>
          <img alt="img" style={{width: '34vw', height: '46vh', left:'5vw', top: '48vh', position: 'absolute', borderRadius: 20}} src={image2} />

          {/* div contains title and bullet points */}
          <div style={{width: '48vw', left:'50vw', top: '13vh', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 40, display: 'inline-flex'}}>
            
            {/* Title */}
            <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 50, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Let CropChain Help</div>

            {/* a div container for 5 points     */}
            <div style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 20, display: 'flex'}}>
              
              {/* 1st point */}
              <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
                  {/* Tick icon */}
                  <img src = {tick_icon} alt="img" />   
                </div>
                {/* description */}
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Contribute to control agricultural product quality.</div>
              </div>

              {/* 2nd point */}
              <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
                  {/* Tick icon */}
                  <img src = {tick_icon} alt="img" />
                </div>
                {/* description */}
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Prevent the risk of fake and illegal agricultural products.</div>
              </div>

              {/* 3rd point */}
              <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
                  {/* Tick icon */}
                  <img src = {tick_icon} />
                </div>
                {/* description */}
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Build reputation for brands and businesses.</div>
              </div>

              {/* 4th point */}
              <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
                  {/* Tick icon */}
                  <img src = {tick_icon} alt="img" />
                </div>
                {/* description */}
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400',wordWrap: 'break-word'}}>Give customers full access to where, when, and how their food was produced.</div>
              </div>
              
              {/* 5th point */}
              <div style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
                <div style={{width: 50, height: 50, position: 'relative', overflow: 'hidden'}}>
                  {/* Tick icon */}
                  <img src = {tick_icon} alt="img" />
                </div>
                {/* description */}
                <div style={{width: 630, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#FEFAE0', fontSize: 22, fontFamily: 'Gabarito', fontWeight: '400', wordWrap: 'break-word'}}>Build a transparent future for agriculture with secure, traceable data.</div>
              </div>

            </div>
          </div>

          {/* Brocolli icon container */}
          <div style={{width: 210, height: 210, left: '85vw', top: '80vh', position: 'absolute', transform: 'rotate(-5deg)', transformOrigin: 'top left'}}>
              <img src ={brocoli} alt="img"/>
          </div>
      </div>

      {/* Spacing */}
      <div style={{height: '150px', width: '100%'}}></div> 

    </body>


  );
};

export default Home;
