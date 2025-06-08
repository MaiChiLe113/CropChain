/**
 * - Author: Tran Minh Hai
 * - Student ID:105550542
 * - File: Login.js
 * - Description: the login page
 */
import { Typography } from "@mui/material"; // Used for text styling
import React, { useState } from "react"; // React hooks for state management
import { useNavigate } from "react-router-dom"; // Used for navigation
import ChainIcon from "../../../images/icons/chain-icon"; // Importing a custom icon
import "./Login.css"; // Importing styles
import BasketIcon from "../../../images/icons/basket-icon"; // Another custom icon
import Button from "@mui/material/Button"; // Material UI button component
import TextField from "@mui/material/TextField"; // Material UI text field component
import Box from "@mui/material/Box"; // Box component for layout
import Checkbox from "@mui/material/Checkbox"; // Checkbox component
import BackButton from "../BackButton/BackButton"; // Custom back button component

const label = { inputProps: { "aria-label": "Checkbox demo" } }; // Accessibility label for the checkbox

// Regular expressions for input validation
const regex = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Validates email format
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, // Ensures password is at least 8 chars, includes letters and numbers
};

// Login component handles user authentication
export default function Login({ onLogin }) {
  // State variables for email, password, errors, and touch tracking
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });

  const navigate = useNavigate(); // Hook for navigation

  // Function to validate input fields based on regex patterns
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

  // Handles input changes and updates state accordingly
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

  // Handles form submission, validates inputs, and manages login logic
  const handleSubmit = (e) => {
    e.preventDefault();
    const emailError = validate("email", email);
    const passwordError = validate("password", password);
    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });

    if (emailError || passwordError) return; // Stops submission if errors exist
    setLoggedIn(true); // Updates logged-in state

    if (onLogin) {
      onLogin(email); // Calls the provided login function
    }

    navigate("/"); // Redirects to homepage after login
  };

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
              {/* Icon placements */}
              <ChainIcon style={{ position: "absolute", top: "2%", left: "35%", zIndex: 5 }} />
              <ChainIcon style={{ position: "absolute", top: "20%", left: 0 }} />
            </Box>
          </div>
          <div className="basket">
            <BasketIcon style={{ top: "50%", left: "50%" }} />
          </div>
          <Typography className="welcome" variant="h1" fontSize={"6rem"} color="primary.contrastText">
            Welcome <br></br> back!
          </Typography>
        </Box>
      </Box>

      {/* Login form */}
      <Box className="formcontainer">
        <Box className="form">
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 2 }}>
              <BackButton sx={{ width: "auto" }} /> {/* Custom back button */}
            </Box>

            <Typography className="Title" variant="h4" fontSize={50}>
              Log In
            </Typography>

            {/* Email and password fields */}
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

            {/* Remember me and forgot password options */}
            <div className="options">
              <div className="remember">
                <Checkbox {...label} defaultChecked />
                <Typography variant="body1">Remember me!</Typography>
              </div>
              <Button variant="text" sx={{ width: "auto" }}>Forgot Password?</Button>
            </div>

            {/* Login button */}
            <Button type="submit" sx={{ mt: 2, mb: 2 }}>Log In</Button>

            {/* Signup option */}
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
              <Typography variant="h5" color="theme.palette.primary">Don't have an account?</Typography>
              <Button variant="text" sx={{ width: "auto", ml: 1 }} onClick={() => navigate("/signup")}>Create one now!</Button>
            </Box>
          </form>
        </Box>
      </Box>
    </Box>
  );
}