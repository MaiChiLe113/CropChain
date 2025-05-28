import { Typography } from "@mui/material";
import React from "react";
import ChainIcon from "../icons/chain-icon"
import theme from "../../theme.js"
import "./login.css"
import BasketIcon from "../icons/basket-icon";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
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
                        <Typography>Welcome back!</Typography>

                  </box>

                  <box className="formcontainer">
                        <Button variant="text"> &lt; Back</Button>
                        <Typography variant="h1" sx={(theme.palette.info.main)} >Log In</Typography>

                        <Box
                              component="form"
                              sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                              noValidate
                              autoComplete="off"
                        >
                              <TextField id="outlined-basic" label="Email" variant="outlined" />
                              <TextField id="filled-basic" label="Password" variant="outlined" />
                              
                        </Box>
                        <box className="form">
                              <form>
                                    <div class="input-group">
                                          <span class="icon">✉️</span>
                                          <input type="email" placeholder="Email" required />
                                    </div>

                                    <div class="input-group">
                                          <span class="icon">🔒</span>
                                          <input type="password" placeholder="Password" required />
                                          <span class="toggle">👁️</span>
                                    </div>

                                    <div class="options">
                                          <label class="remember">
                                                <input type="checkbox" />
                                                Remember me
                                          </label>
                                      <a href="#">Forgot Password?</a>
                                    </div>

                                    <button type="submit">Log In</button>
                              </form>
                        </box>
                  </box>
            </box>
      );
}           
