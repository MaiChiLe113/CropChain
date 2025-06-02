import { Typography } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- Add this import
import ChainIcon from "../icons/chain-icon";
import "./login.css";
import BasketIcon from "../icons/basket-icon";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";


const label = { inputProps: { "aria-label": "Checkbox demo" } };
export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate(); // <-- Add this line

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoggedIn(true);
    if (onLogin) {
      onLogin(email);
    }
    navigate("/"); // <-- Redirect to home after login
  };

  return (
    <Box className="login">
      <Box
        className="rightbox"
        sx={{ position: "relative", overflow: "hidden" }}
      >
        <Box className="greenbox">
          <div className="chains">
            <Box
              className="group"
              sx={{
                position: "relative",
                width: 323,
                height: 323,
                overflow: "hidden",
              }}
            >
              <ChainIcon
                style={{
                  position: "absolute",
                  top: "2%",
                  left: "35%",
                  zIndex: 5,
                }}
              />
              <ChainIcon
                style={{ position: "absolute", top: "20%", left: 0 }}
              />
            </Box>
          </div>
          <div className="basket">
            <BasketIcon style={{ top: "50%", left: "50%" }} />
          </div>
          <Typography
            className="welcome"
            variant="h1"
            fontSize={"6rem"}
            color="primary.contrastText"
          >
            Welcome <br></br> back!
          </Typography>
        </Box>
      </Box>

      <Box className="formcontainer">
        <Box className="form">
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 2 }}>
              <Button variant="text" sx={{ width: "auto" }} onClick={() => navigate(-1)}>
                {" "}
                &lt; Back
              </Button>
            </Box>

            <Typography variant="h4" fontSize={50} align={"left"}>
              Log In
            </Typography>

            <Box
              className="input"
              sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
              noValidate
              autoComplete="off"
            >
              <TextField
                id="outlined-basic"
                label="Email"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                id="filled-basic"
                label="Password"
                variant="outlined"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Box>

            <div className="options">
              <div className="remember">
                <Checkbox {...label} defaultChecked />
                <Typography variant="body1">Remember me!</Typography>
              </div>
              <Button variant="text" sx={{ width: "auto" }}>
                Forgot Password?
              </Button>
            </div>

            <Button type="submit" sx={{ mt: 2 }}>
              Log In
            </Button>
          </form>
        </Box>
      </Box>
    </Box>
  );
}
