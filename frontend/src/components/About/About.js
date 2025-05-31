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
import background from '../../images/about1.jpg';

export default function About () {

const Item = styled(Paper)(({ theme }) => ({
padding: theme.spacing(1),
textAlign: 'center',
  }),
);
return(
<body style={{overflowX: 'hidden'}}>

      {/* Page 1 */}


    <div style={{textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#386641', fontSize: 80, fontFamily: 'Covered By Your Grace', fontWeight: '400', wordWrap: 'break-word'}}>Meet our Developers</div>

    <div style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#89B35C', fontSize: 24, fontFamily: 'Gabarito', fontWeight: '400',  wordWrap: 'break-word', marginBottom:'3%'}}>People behind ideas of CropChain</div>

    <Box sx={{ flexGrow: 1 }}>
    <Grid container spacing={2}>
    <Grid item xs={12} md={3} xl={3}>
    <Item>
    <img src={background} alt="Developer" style={{width: '100%', height: '100%'}}/>
    </Item>
    </Grid>
    <Grid item xs={12} md={3} xl={3}>
    <Item> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo 
    </Item>
    </Grid>
    <Grid item xs={12} md={3} xl={3}>
    <Item>xs=4</Item>
    </Grid>
    <Grid item xs={12} md={3} xl={3}>
    <Item>xs=8</Item>
    </Grid>
    </Grid>
    </Box>

</body>
);
}

