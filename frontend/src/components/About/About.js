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
  Grid,
  Card, 
  CardContent,
  CardMedia, 

} from "@mui/material";
import theme from "../../theme.js";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import PartnerData from '../../Data/PartnerData.js'
import person1 from '../../images/about2.png';
import person2 from '../../images/about3.png';
import person3 from '../../images/about4.png';
import person4 from '../../images/about5.png';
import './About.css';

export default function About () {

const Item = styled(Paper)(({ theme }) => ({
padding: theme.spacing(1),
textAlign: 'center',
  }),
);
return(
  <>
        <body style={{overflowX: 'hidden'}}>
        {/* Page 1 */}
        <section style={{width: '100%', height: '100vh'}}>
            <div className="container">
                <div className='cover1' style={{width: '100%', height: '100%', position: 'relative'}}>
                    <div style={{width: '53vw', left:'10vw', top:'15vh', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex'}}>
                        <div><h1>About Us!</h1></div>
                        <div><h3>See our Staff and Stuff!!</h3></div>
                    </div>
                </div>
            </div>
        </section>

        {/* Page 2 */}

        <div style={{height: '25px', width: '100%'}}></div> 
        <div className="title" style={{fontFamily: "Covered By Your Grace"}}>Meet our Developers</div>

        <Box sx={{ flexGrow: 1 }} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
            <Grid container spacing={2} marginLeft={'5%'} marginRight={'5%'} justifyContent="center" >
                <Grid item xs={12} md={2} xl={2}>
                    <Item>
                        <img src={person1} alt="Developer" style={{width:'250px'}}/>
                        <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Le Mai Chi</div>
                        <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 105555880</div>
                    </Item>
                </Grid>
                <Grid item xs={12} md={2} xl={2}>
                    <Item>     
                        <img src={person2} alt="Developer" style={{width:'250px'}} />
                        <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Nguyen Duc Nam</div>
                        <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 105544406</div>
                    </Item>
                </Grid>
                <Grid item xs={12} md={2} xl={2}>
                    <Item>    
                        <img src={person3} alt="Developer" style={{width:'250px'}}/>
                        <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Tran Minh Hai</div>
                        <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 105550542</div>
                    </Item>
                </Grid>
                <Grid item xs={12} md={2} xl={2}>
                    <Item>    
                        <img src={person4} alt="Developer" style={{width:'250px'}} />
                        <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Nguyen Thanh Tai</div>
                        <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 104808635</div>
                    </Item>
                </Grid>
            </Grid>
        </Box>

        {/* Page 3 */}
        <div style={{height: '50px', width: '100%'}}></div> 
        <div className="title" style={{fontFamily: "Covered By Your Grace"}}>Our Partners</div>
        <Box mt={8} style={{ justifyContent: 'center', alignItems: 'center', marginTop: '0'}}>
            <Grid container spacing={3} justifyContent="center">
                {PartnerData.map((partner, index) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} key={index}>
                        <Card 
                            sx={{
                                height: 220,
                                width: 200,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                p: 2,
                                borderRadius: 2,
                                boxShadow: 3,

                                }}
                        >
                            <CardMedia 
                                component="img"
                                height="140"
                                image={partner.logo}
                                alt = {`${partner.name} logo`}
                                sx={{
                                  height: 100,
                                  maxWidth: 140,
                                  objectFit: 'contain',
                                  mb: 1,
                                }}
                            />
                            <CardContent sx={{alignContent:'center', textAlign:'center',}}>
                                <Typography variant="h4">{partner.name}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                ))}
            </Grid>
        </Box>







      {/* Page 2 */}
<div style={{width: '100%', height: '100%', position: 'relative', overflow: 'hidden'}}>
    <div style={{width: 1277, height: 603.19, left: 82, top: 118, position: 'absolute'}}>
        <div style={{width: 570, height: 184.19, left: 0, top: 0, position: 'absolute'}}>
            <div style={{width: 570, height: 36, left: 0, top: 0, position: 'absolute'}} />
            <div style={{width: 570, height: 89, left: 0, top: 36, position: 'absolute'}}>
                <div style={{width: 485.48, height: 115.20, left: 0, top: -0.31, position: 'absolute', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#1F1E17', fontSize: 48, fontFamily: 'Gabarito', fontWeight: '400', lineHeight: 20, wordWrap: 'break-word'}}>CropChain</div>
                <div style={{width: 142.84, height: 36, left: 0, top: 0, position: 'absolute', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#EEC044', fontSize: 24, fontFamily: 'Covered By Your Grace', fontWeight: '400', lineHeight: 36, wordWrap: 'break-word'}}>Get to Know Us</div>
            </div>
            <div style={{width: 570, height: 59, left: 0, top: 125, position: 'absolute'}}>
                <div style={{width: 551.20, height: 60, left: 0, top: -0.50, position: 'absolute', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#4BAF47', fontSize: 20, fontFamily: 'Manrope', fontWeight: '700', lineHeight: 30, wordWrap: 'break-word'}}>Find more about how we - the development team, how we get the idea of CropChain and how we build it</div>
            </div>
        </div>
        <div style={{width: 526.62, height: 90, left: 0, top: 177.19, position: 'absolute', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#878680', fontSize: 16, fontFamily: 'Manrope', fontWeight: '500', lineHeight: 30, wordWrap: 'break-word'}}>Meet CropChain developers (Only 3 PEOPLE!!!!), their resources and their guidance</div>
        <div style={{width: 570, height: 84, left: 0, top: 318.19, position: 'absolute'}}>
            <div style={{width: 16, height: 16, left: 0, top: 11, position: 'absolute', overflow: 'hidden'}}>
                <div style={{width: 16, height: 11.94, left: 0, top: 2.03, position: 'absolute', background: '#C5CE38'}} />
            </div>
            <div style={{width: 289.47, height: 36, left: 31, top: 0, position: 'absolute', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#1F1E17', fontSize: 18, fontFamily: 'Manrope', fontWeight: '700', lineHeight: 36, wordWrap: 'break-word'}}>First Year Student</div>
            <div style={{width: 16, height: 16, left: 0, top: 43, position: 'absolute', overflow: 'hidden'}}>
                <div style={{width: 16, height: 11.94, left: 0, top: 2.03, position: 'absolute', background: '#C5CE38'}} />
            </div>
            <div style={{width: 322.11, height: 36, left: 31, top: 32, position: 'absolute', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#1F1E17', fontSize: 18, fontFamily: 'Manrope', fontWeight: '700', lineHeight: 36, wordWrap: 'break-word'}}>First Big Project</div>
            <div style={{width: 16, height: 16, left: 0, top: 75, position: 'absolute', overflow: 'hidden'}}>
                <div style={{width: 16, height: 11.94, left: 0, top: 2.03, position: 'absolute', background: '#C5CE38'}} />
            </div>
            <div style={{width: 297.76, height: 36, left: 31, top: 64, position: 'absolute', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#1F1E17', fontSize: 18, fontFamily: 'Manrope', fontWeight: '700', lineHeight: 36, wordWrap: 'break-word'}}>The only E-Agriculture Group</div>
        </div>
        <div style={{width: 196.31, height: 60, left: 0, top: 543.19, position: 'absolute', background: '#4BAF47', overflow: 'hidden', borderRadius: 10}}>
            <div style={{width: 96.66, height: 30, left: 50, top: 15, position: 'absolute', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'white', fontSize: 14, fontFamily: 'Manrope', fontWeight: '700', lineHeight: 30, wordWrap: 'break-word'}}>Read Now</div>
        </div>
        <img style={{width: 450, height: 601, left: 827, top: 2, position: 'absolute'}} src="https://placehold.co/450x601" />
        <img style={{width: 290, height: 321, left: 707, top: 282, position: 'absolute'}} src="https://placehold.co/290x321" />
        <div style={{width: 100, height: 100, left: 767, top: 223, position: 'absolute', background: '#C5CE38', borderRadius: 10}} />
    </div>
</div>
<div style={{height: '150px', width: '100%'}}></div> 
</body>
</>
);
}

