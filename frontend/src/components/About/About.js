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
import background from '../../images/about2.png';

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


    <div className="title" style={{fontFamily: "Covered By Your Grace"}}>Meet our Developers</div>

    <Box sx={{ flexGrow: 1 }} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
    <Grid container spacing={2} marginLeft={'5%'} marginRight={'5%'} >
    <Grid item xs={12} md={2} xl={2}>
    <Item>
    <img src={background} alt="Developer" style={{width:'350px'}}/>
    <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Strawberry</div>
    <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 105555880</div>
    </Item>
    </Grid>
    <Grid item xs={12} md={2} xl={2}>
    <Item>     <img src={background} alt="Developer" style={{width:'350px'}} />
        <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Strawberry</div>
    <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 105555880</div>
    </Item>
    </Grid>
    <Grid item xs={12} md={2} xl={2}>
    <Item>    <img src={background} alt="Developer" style={{width:'350px'}}/>
        <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Strawberry</div>
    <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 105555880</div>
    </Item>
    
    </Grid>
    <Grid item xs={12} md={2} xl={2}>
    <Item>    <img src={background} alt="Developer" style={{width:'350px'}} />
        <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#04000B', fontSize: 20, fontFamily: 'Gabarito', fontWeight: '600', wordWrap: 'break-word'}}>Strawberry</div>
    <div style={{width: '100%', height: '100%', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#49A760', fontSize: 18, fontFamily: 'Gabarito', fontWeight: '300', wordWrap: 'break-word'}}>Student ID: 105555880</div>
    </Item>
    </Grid>
    </Grid>
    </Box>

</body>
</>
);
}

