import React, { useState, useRef, useEffect } from "react";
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
import { useNavigate, useLocation } from "react-router-dom"; // <-- add useLocation
import BackButton from "../BackButton/BackButton";

const steps = ["Select Role", "Account Info", "Personal Info", "Confirm"];

function Signup({ onLogin }) {
  // <-- add onLogin prop
  const navigate = useNavigate();
  const location = useLocation(); // <-- get location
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

  // Regex patterns
  const regex = {
    name: /^[a-zA-Z\s]{2,}$/,
    age: /^(?:[1-9]|[1-9]\d|1[01]\d|120)$/, // 1-120
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, // At least 8 chars, at least one letter and one number
    phone: /^\d{10,15}$/, // simple phone validation (10-15 digits)
    office: /^.{2,}$/, // at least 2 characters
  };

  // Validate function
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

  // Debounced handleChange for validation
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));

    if (debounceTimers.current[name])
      clearTimeout(debounceTimers.current[name]);
    debounceTimers.current[name] = setTimeout(() => {
      setErrors((prev) => ({
        ...prev,
        [name]: value === "" ? "" : validate(name, value), // Clear error if field is empty
      }));
    }, 400);
  };

  // Check if current step is valid
  const isStepValid = () => {
    if (step === 1) {
      return (
        formData.email &&
        !validate("email", formData.email) &&
        formData.password &&
        !validate("password", formData.password)
      );
    }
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
    if (step === 0) {
      return !!pendingRole;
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

  const handleSubmit = () => {
    console.log("Submitted:", formData);
    if (onLogin) {
      onLogin(formData.email); // Set user as logged in
    }
    navigate("/"); // Navigate to home page after submit
  };

  const roles = [
    { label: "I am a Customer", value: "customer" },
    { label: "I work for the Company", value: "employee" },
  ];

  // Dynamic steps based on role
  const getSteps = () => {
    if (pendingRole === "employee" || formData.role === "employee") {
      return ["Select Role", "Account Info", "Company Info", "Confirm"];
    } else if (pendingRole === "customer" || formData.role === "customer") {
      return ["Select Role", "Account Info", "Personal Info", "Confirm"];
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
              Step 3:{" "}
              {formData.role === "employee" ? "Company Info" : "Personal Info"}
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
            <Typography>
              <strong>Role:</strong> {formData.role}
            </Typography>
            <Typography>
              <strong>Email:</strong> {formData.email}
            </Typography>
            {formData.role === "employee" ? (
              <>
                <Typography>
                  <strong>Office:</strong> {formData.office}
                </Typography>
                <Typography>
                  <strong>Phone:</strong> {formData.phone}
                </Typography>
              </>
            ) : (
              <>
                <Typography>
                  <strong>Name:</strong> {formData.name}
                </Typography>
                <Typography>
                  <strong>Age:</strong> {formData.age}
                </Typography>
              </>
            )}
          </>
        );
      default:
        return "Unknown step";
    }
  };

  // Preselect role if passed from navigation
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
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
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
        {step < getSteps().length - 1 && (
          <Button
            variant="contained"
            color="primary"
            onClick={handleNext}
            disabled={!isStepValid()}
          >
            Next
          </Button>
        )}
        {step === getSteps().length - 1 && (
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit
          </Button>
        )}
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mt: 1,
        }}
      >
        <Typography variant="h5" color="theme.palette.primary">
          Already have an account?
        </Typography>
        <Button
          variant="text"
          sx={{ width: "auto", ml: 1 }}
          onClick={() => navigate("/login")}
        >
          Log in!
        </Button>
      </Box>
    </Box>
  );
}

export default Signup;
