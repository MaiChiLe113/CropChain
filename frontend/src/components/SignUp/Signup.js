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
} from '@mui/material';
import { useNavigate } from "react-router-dom";


const steps = ['Select Role', 'Account Info', 'Personal Info', 'Confirm'];

function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    role: '',
    email: '',
    password: '',
    name: '',
    age: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectRole = (role) => {
    setFormData((prev) => ({ ...prev, role }));
    handleNext();
  };

  const handleNext = () => {
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    console.log('Submitted:', formData);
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
              <Button variant="contained" color="primary" onClick={() => selectRole('customer')}>
                I am a Customer
              </Button>
              <Button variant="contained" color="secondary" onClick={() => selectRole('employee')}>
                I work for the Company
              </Button>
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
    <Box sx={{ width: '100%', maxWidth: 500, mx: 'auto', p: 3 }}>

      <Button variant="text" sx={{ width: "auto" }} onClick={() => navigate(-1)}>
                      
        &lt; Back
      </Button>

      <Typography variant="h4" fontSize={50} sx={{margin: '20px'}}>Sign Up</Typography>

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
        {step < steps.length - 1 && step !== 0 && (
          <Button onClick={handleNext}>Next</Button>    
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
