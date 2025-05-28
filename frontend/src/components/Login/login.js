import { Typography } from "@mui/material";
import React from "react";
import ChainIcon from "../icons/chain-icon"
import theme from "../../theme.js"
import "./login.css"
import BasketIcon from "../icons/basket-icon";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
export default function Login(){
      return(
            <box className="login">
                  <box className="rightbox">
                        <div className="chains">
                              <box className="group" sx={{ position: 'relative', width: 323, height: 323 }}>
                                    <ChainIcon style={{ position: 'absolute', top: '2%', left: '35%' }}/>
                                    <ChainIcon style={{ position: 'absolute', top: '20%', left:0 }}/>
                              </box>
                        </div>
                        <div className="basket">
                              <BasketIcon style={{top:'50%', left:'50%'}}/>
                        </div>
                        <Typography className="welcome" variant="h1" fontSize={'6rem'} color="primary.contrastText">Welcome <br></br> back!</Typography>

                  </box>

                  <box className="formcontainer">
                        <box className="form">
                              <form>
                                    <Button variant="text"> &lt; Back</Button>
                                    <Typography variant="h1" sx={(theme.palette.info.main)} >Log In</Typography>

                                    <Box
                                          className="input"
                                          component="form"
                                          sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                                          noValidate
                                          autoComplete="off"
                                    >
                                          <TextField id="outlined-basic" label="Email" variant="outlined" />
                                          <TextField id="filled-basic" label="Password" variant="outlined" />
                                          
                                    </Box>
                                    

                                    <div class="options">
                                          <div className="remember">
                                                <Checkbox {...label} defaultChecked />
                                                <Typography variant="body1">Remember me!</Typography>
                                          </div>
                                      <a href="#">Forgot Password?</a>
                                    </div>

                                    <Button type="submit" xs={{}}>Log In</Button>
                              </form>
                        </box>
                  </box>
            </box>
      );
}           
