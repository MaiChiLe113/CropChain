/**
 * - Author: Tran Minh Hai
 * - Student ID:105550542
 * - File: Signup.js
 * - Description: the sign up page
 */
import { useState, useRef, useEffect } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Box,
  Button,
  Typography,
  TextField,
  Radio,
  useTheme,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import BackButton from "../BackButton/BackButton";

function Signup({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    role: "",
    email: "",
    password: "",
    name: "",
    age: "",
    phone: "",
    office: "",
  });

  const [pendingRole, setPendingRole] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const debounceTimers = useRef({});

  const regex = {
    name: /^[a-zA-Z\s]{2,}$/, 
    age: /^(?:[1-9]|[1-9]\d|1[01]\d|120)$/, 
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 
    password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, 
    phone: /^\d{10,15}$/, 
    office: /^.{2,}$/,
  };

  const validate = (field, value) => {
    switch (field) {
      case "name":
        return regex.name.test(value) ? "" : "Name must be at least 2 letters";
      case "age":
        return regex.age.test(value) ? "" : "Please enter a valid age";
      case "email":
        return regex.email.test(value) ? "" : "Invalid email";
      case "password":
        return regex.password.test(value)
          ? ""
          : "Password must be at least 8 characters and include both a letter and a number";
      case "phone":
        return regex.phone.test(value) ? "" : "Enter a valid phone number";
      case "office":
        return regex.office.test(value)
          ? ""
          : "Office name must be at least 2 characters";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));

    if (debounceTimers.current[name])
      clearTimeout(debounceTimers.current[name]);
    debounceTimers.current[name] = setTimeout(() => {
      setErrors((prev) => ({
        ...prev,
        [name]: value === "" ? "" : validate(name, value),
      }));
    }, 400);
  };

  const isStepValid = () => {
    if (step === 0) return !!pendingRole;
    if (step === 1)
      return formData.email &&
        !validate("email", formData.email) &&
        formData.password &&
        !validate("password", formData.password);
    if (step === 2) {
      if (formData.role === "employee") {
        return (
          formData.office &&
          !validate("office", formData.office) &&
          formData.phone &&
          !validate("phone", formData.phone)
        );
      } else {
        return (
          formData.name &&
          !validate("name", formData.name) &&
          formData.age &&
          !validate("age", formData.age)
        );
      }
    }
    return true;
  };

  const handleNext = () => {
    if (step === 0) {
      if (!pendingRole) {
        alert("Please select a role");
        return;
      }
      setFormData((prev) => ({ ...prev, role: pendingRole }));
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    try {
      const payload = new FormData();
      for (const key in formData) {
        if (formData[key]) payload.append(key, formData[key]);
      }

      const response = await fetch("http://localhost:8000/signup", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();
      if (!response.ok) {
        alert(result.detail || "Signup failed");
        return;
      }

      alert("Signup successful! You're now logged in.");

      if (onLogin) onLogin(result.email);
      navigate("/");
    } catch (error) {
      alert("Server error");
      console.error("Signup error:", error);
    }
  };

  const roles = [
    { label: "I am a Customer", value: "customer" },
    { label: "I work for the Company", value: "employee" },
    { label: "I am a Supplier", value: "supply" },
  ];

  const getSteps = () => {
    if (pendingRole === "employee" || formData.role === "employee") {
      return ["Select Role", "Account Info", "Company Info", "Confirm"];
    } else if (pendingRole === "customer" || formData.role === "customer") {
      return ["Select Role", "Account Info", "Personal Info", "Confirm"];
    } else if (pendingRole === "supplier" || formData.role === "supply") {
      return ["Select Role", "Account Info", "Confirm"];
    }
    return ["Select Role", "Account Info", "Info", "Confirm"];
  };



  const renderStepContent = (stepIndex) => {
    switch (stepIndex) {
      case 0:
        return (
          <>
            <Typography variant="h6" gutterBottom>
              Step 1: Select Role
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              {roles.map((role) => {
                const selected = pendingRole === role.value;
                return (
                  <Box
                    key={role.value}
                    onClick={() => setPendingRole(role.value)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      backgroundColor: selected
                        ? theme.palette.primary.main
                        : theme.palette.grey[0],
                      borderRadius: 15,
                      padding: 2,
                      cursor: "pointer",
                      border: selected
                        ? `2px solid ${theme.palette.primary.main}`
                        : `2px solid ${theme.palette.grey[400]}`,
                      transition: "background-color 0.3s, border 0.3s",
                    }}
                  >
                    <Radio
                      checked={selected}
                      value={role.value}
                      onChange={() => setPendingRole(role.value)}
                      sx={{
                        color: theme.palette.info,
                        "&.Mui-checked": {
                          color: theme.palette.secondary.main,
                        },
                      }}
                    />
                    <Typography
                      variant="h5"
                      sx={{
                        color: selected
                          ? theme.palette.secondary.main
                          : theme.palette.info,
                      }}
                    >
                      {role.label}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </>
        );
      case 1:
        return (
          <>
            <Typography variant="h6" gutterBottom>
              Step 2: Account Info
            </Typography>
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              error={!!errors.email && touched.email}
              helperText={touched.email && errors.email}
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              margin="normal"
              error={!!errors.password && touched.password}
              helperText={touched.password && errors.password}
            />
          </>
        );
      case 2:
        return (
          <>
            <Typography variant="h6" gutterBottom>
              Step 3: {formData.role === "employee" ? "Company Info" : "Personal Info"}
            </Typography>
            {formData.role === "employee" ? (
              <>
                <TextField
                  fullWidth
                  label="Office Name"
                  name="office"
                  value={formData.office}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors.office && touched.office}
                  helperText={touched.office && errors.office}
                />
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors.phone && touched.phone}
                  helperText={touched.phone && errors.phone}
                />
              </>
            ) : (
              <>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors.name && touched.name}
                  helperText={touched.name && errors.name}
                />
                <TextField
                  fullWidth
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors.age && touched.age}
                  helperText={touched.age && errors.age}
                />
              </>
            )}
          </>
        );
      case 3:
        return (
          <>
            <Typography variant="h6" gutterBottom>
              Step 4: Confirm Details
            </Typography>
            <Typography><strong>Role:</strong> {formData.role}</Typography>
            <Typography><strong>Email:</strong> {formData.email}</Typography>
            {formData.role === "employee" ? (
              <>
                <Typography><strong>Office:</strong> {formData.office}</Typography>
                <Typography><strong>Phone:</strong> {formData.phone}</Typography>
              </>
            ) : (
              <>
                <Typography><strong>Name:</strong> {formData.name}</Typography>
                <Typography><strong>Age:</strong> {formData.age}</Typography>
              </>
            )}
          </>
        );
      default:
        return "Unknown step";
    }
  };

  useEffect(() => {
    if (location.state && location.state.preselectRole) {
      setPendingRole(location.state.preselectRole);
    }
  }, [location.state]);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 500,
        mx: "auto",
        p: 3,
        alignContent: "center",
        marginTop: "5%",
      }}
    >
      <BackButton sx={{ width: "auto" }} />
      <Typography variant="h4" fontSize={50} sx={{ margin: "20px" }}>
        Sign Up
      </Typography>
      <Stepper activeStep={step} alternativeLabel>
        {getSteps().map((label) => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>
      <Box mt={4}>{renderStepContent(step)}</Box>
      <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
        <Button
          color="inherit"
          disabled={step === 0}
          onClick={handleBack}
          sx={{ mr: 1 }}
        >
          Back to previous step
        </Button>
        <Box sx={{ flex: "1 1 auto" }} />
        {step < getSteps().length - 1 ? (
          <Button variant="contained" color="primary" onClick={handleNext} disabled={!isStepValid()}>
            Next
          </Button>
        ) : (
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit
          </Button>
        )}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mt: 1 }}>
        <Typography variant="h5" color="theme.palette.primary">Already have an account?</Typography>
        <Button variant="text" sx={{ width: "auto", ml: 1 }} onClick={() => navigate("/login")}>
          Log in!
        </Button>
      </Box>
    </Box>
  );
}

export default Signup;
