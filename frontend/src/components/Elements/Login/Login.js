import { Typography } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ChainIcon from "../../../images/icons/chain-icon";
import "./Login.css";
import BasketIcon from "../../../images/icons/basket-icon";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import BackButton from "../BackButton/BackButton";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

// Regex patterns (same as Signup)
const regex = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, // At least 8 chars, at least one letter and one number
};

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const navigate = useNavigate(); 

  const validate = (field, value) => {
    switch (field) {
      case "email":
        return regex.email.test(value) ? "" : "Invalid email";
      case "password":
        return regex.password.test(value)
          ? ""
          : "Password must be at least 8 characters and include both a letter and a number";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") setEmail(value);
    if (name === "password") setPassword(value);
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: value === "" ? "" : validate(name, value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailError = validate("email", email);
    const passwordError = validate("password", password);
    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });
    if (emailError || passwordError) return;
    setLoggedIn(true);
    if (onLogin) {
      onLogin(email);
    }
    navigate("/"); 
  };

  return (
    <Box className="login">
      <Box
        className="rightbox"
        sx={{ overflow: "hidden" }}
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
              <BackButton sx={{ width: "auto" }} />
            </Box>

            <Typography className="Title" variant="h4" fontSize={50} >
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
                name="email"
                value={email}
                onChange={handleChange}
                error={!!errors.email && touched.email}
                helperText={touched.email && errors.email}
              />
              <TextField
                id="filled-basic"
                label="Password"
                variant="outlined"
                type="password"
                name="password"
                value={password}
                onChange={handleChange}
                error={!!errors.password && touched.password}
                helperText={touched.password && errors.password}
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

            <Button type="submit" sx={{ mt: 2, mb:2 }}>
              Log In
            </Button>

            <Box sx={{display:"flex", justifyContent: 'center', alignItems:'center'}}>
              <Typography 
                variant="h5"
                color="theme.palette.primary"
              >Don't have an account?</Typography>
              <Button 
                variant="text" 
                sx={{width:'auto', ml:1}}
                onClick={() => navigate('/signup')}
                >Create one now!</Button>
            </Box>
          </form>
        </Box>
      </Box>
    </Box>
  );
}
