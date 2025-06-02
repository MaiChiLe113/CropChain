import React, { useState } from 'react';
import {
  Stepper,
  Step,
  StepLabel,
  Box,
  Button,
  Typography,
  TextField,
  Radio,
  ButtonBase,
  useTheme,
} from '@mui/material';
import { useNavigate } from "react-router-dom";

const steps = ['Select Role', 'Account Info', 'Personal Info', 'Confirm'];

function Signup() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    role: '',
    email: '',
    password: '',
    name: '',
    age: '',
  });

  const [pendingRole, setPendingRole] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
    console.log('Submitted:', formData);
  };

  const roles = [
    { label: 'I am a Customer', value: 'customer' },
    { label: 'I work for the Company', value: 'employee' },
  ];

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
                        '&.Mui-checked': {
                          color: theme.palette.secondary.main}
                      }}
                    />
                    <Typography 
                      variant="h5"
                      sx={{
                        color: selected ? theme.palette.secondary.main : theme.palette.info
                      }}
                    >{role.label}</Typography>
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
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              margin="normal"
            />
          </>
        );
      case 2:
        return (
          <>
            <Typography variant="h6" gutterBottom>
              Step 3: Personal Info
            </Typography>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Age"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              margin="normal"
            />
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
            <Typography><strong>Name:</strong> {formData.name}</Typography>
            <Typography><strong>Age:</strong> {formData.age}</Typography>
          </>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 500, mx: 'auto', p: 3, alignContent:'center', marginTop:'5%' }}>
      <Button variant="text" sx={{ width: "auto" }} onClick={() => navigate(-1)}>
        &lt; Back
      </Button>

      <Typography variant="h4" fontSize={50} sx={{ margin: '20px' }}>Sign Up</Typography>

      <Stepper activeStep={step} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box mt={4}>{renderStepContent(step)}</Box>

      <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
        <Button
          color="inherit"
          disabled={step === 0}
          onClick={handleBack}
          sx={{ mr: 1 }}
        >
          Back to previous step
        </Button>
        <Box sx={{ flex: '1 1 auto' }} />
        {step < steps.length - 1 && (
          <Button
            variant="contained"
            color="primary"
            onClick={handleNext}
          >
            Next
          </Button>
        )}
        {step === steps.length - 1 && (
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit
          </Button>
        )}
      </Box>
    </Box>
  );
}

export default Signup;
