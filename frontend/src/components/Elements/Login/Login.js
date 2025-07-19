/**
 * - Author: Tran Minh Hai
 * - Student ID: 105550542
 * - File: Login.js
 * - Description: the login page
 */

import { Select, MenuItem, FormControl } from "@mui/material";
import { Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ChainIcon from "../../../images/icons/chain-icon";
import "./Login.css";
import BasketIcon from "../../../images/icons/basket-icon";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import BackButton from "../BackButton/BackButton";
import Alert from "@mui/material/Alert";


const label = { inputProps: { "aria-label": "Checkbox demo" } };

const regex = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
};

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [alertMessage, setAlertMessage] = useState("");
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
const handleSubmit = async (e) => {
  e.preventDefault();

  // Validate role before continuing
  if (!selectedRole) {
    alert("Please select your role");
    return;
  }

  const emailError = validate("email", email);
  const passwordError = validate("password", password);
  setErrors({ email: emailError, password: passwordError });
  setTouched({ email: true, password: true });

  if (emailError || passwordError) return;

  try {
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    const response = await fetch("http://localhost:8000/login", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      setAlertMessage(result.detail || "Login failed");
      return;
    }

    setLoggedIn(true);
    localStorage.setItem("userRole", result.role || selectedRole);
    if (onLogin) onLogin(result.email);
    navigate("/");

  } catch (error) {
    console.error("Login error:", error);
    setAlertMessage("Server error");
  }
};


  const [selectedRole, setSelectedRole] = useState("customer");


  return (
    <Box className="login">
      {/* Right-side visual elements */}
      <Box className="rightbox" sx={{ overflow: "hidden" }}>
        <Box className="greenbox">
          <div className="chains">
            <Box
              className="group"
              sx={{ position: "relative", width: 323, height: 323, overflow: "hidden" }}
            >
              <ChainIcon style={{ position: "absolute", top: "2%", left: "35%", zIndex: 5 }} />
              <ChainIcon style={{ position: "absolute", top: "20%", left: 0 }} />
            </Box>
          </div>
          <div className="basket">
            <BasketIcon style={{ top: "50%", left: "50%" }} />
          </div>
          <Typography className="welcome" variant="h1" fontSize={"6rem"} color="primary.contrastText">
            Welcome <br /> back!
          </Typography>
        </Box>
      </Box>

      {/* Login form */}
      <Box className="formcontainer">
        <Box className="form">
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 2 }}>
              <BackButton sx={{ width: "auto" }} />
            </Box>

            <Typography className="Title" variant="h4" fontSize={50}>
              Log In
            </Typography>
             {alertMessage && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {alertMessage}
              </Alert>
            )}
              <FormControl fullWidth sx={{ mt: 2, mb: 2 }} required>
                <Select
                  value={selectedRole}
                  onChange={(e) => {
                    setSelectedRole(e.target.value);
                    localStorage.setItem("userRole", e.target.value);
                  }}
                  displayEmpty
                  error={!selectedRole}
                >
                  <MenuItem value="">
                    <em>Select your role</em>
                  </MenuItem>
                  <MenuItem value="customer">Customer</MenuItem>
                  <MenuItem value="merchant">Merchant</MenuItem>
                  <MenuItem value="supply">Supply Chain</MenuItem>
                </Select>
              </FormControl>
            <Box className="input" sx={{ "& > :not(style)": { m: 1, width: "25ch" } }} noValidate autoComplete="off">
              <TextField
                label="Email"
                variant="outlined"
                name="email"
                value={email}
                onChange={handleChange}
                error={!!errors.email && touched.email}
                helperText={touched.email && errors.email}
              />
              <TextField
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
              <Button variant="text" sx={{ width: "auto" }}>Forgot Password?</Button>
            </div>

            <Button type="submit" sx={{ mt: 2, mb: 2 }}>
              Log In
            </Button>

            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
              <Typography variant="h5" color="theme.palette.primary">
                Don't have an account?
              </Typography>
              <Button variant="text" sx={{ width: "auto", ml: 1 }} onClick={() => navigate("/signup")}>
                Create one now!
              </Button>
            </Box>
          </form>
        </Box>
      </Box>
    </Box>
  );
}
