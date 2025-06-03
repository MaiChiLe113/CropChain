import React, { useState } from 'react';
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import steps from '../../Data/SupplyData';

// Define a CSS keyframes animation for a pulsing effect
const pulseAnimation = `
@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.6; }
  100% { transform: scale(1); opacity: 1; }
}
`;

// Inject the animation into the document head if running in the browser
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.innerHTML = pulseAnimation;
  document.head.appendChild(style);
}

// Main component for updating the product status
export default function UpdateStatus({ onUpdate }) {
  // State for the selected step, date, and location
  const [stepIndex, setStepIndex] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');

  // Theme and responsive breakpoint hooks
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();

  // The current step index (hardcoded to 6 for now)
  const currentStep = 6;

  // Handle form submission: validate and call onUpdate prop
  const handleSubmit = () => {
    if (stepIndex === '' || !date || !location) return;

    onUpdate(stepIndex, { date, location });
    setStepIndex('');
    setDate('');
    setLocation('');
  };

  return (
    <>
      {/* Back button to navigate to the previous page */}
      <Button variant="text" sx={{ width: 'auto' }} onClick={() => navigate(-1)}>
        &lt; Back
      </Button>

      {/* Page title */}
      <Typography className="Title" variant="h4" fontSize={40} sx={{ textAlign: 'center', mb: 3 }}>
        Update Product Status
      </Typography>

      {/* Stepper visualization of the supply chain steps */}
      <Box
        sx={{
          width: '100%',
          overflowX: 'auto',
          p: 3,
          minHeight: '40vh',
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Box
          sx={{
            display: isSmallScreen ? 'block' : 'flex',
            flexDirection: isSmallScreen ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'center',
            mt: 4,
            gap: 2,
          }}
        >
          {/* Render each step in the supply chain */}
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <Box sx={{ textAlign: 'center', minWidth: 64 }}>
                {/* Completed or current steps */}
                {index <= currentStep ? (
                  <>
                    {/* Step icon */}
                    <Box
                      sx={{
                        backgroundColor: theme.palette.primary.main,
                        borderRadius: '50%',
                        p: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        width: 32,
                        height: 32,
                        mb: 1,
                      }}
                    >
                      {step.icon}
                    </Box>
                    {/* Step label */}
                    <Typography fontWeight="bold">{step.label}</Typography>
                    {/* Step date, if present */}
                    {step.date && (
                      <Typography variant="body2" color="textSecondary">
                        {step.date}
                      </Typography>
                    )}
                    {/* Step location, if present */}
                    {step.location && (
                      <Typography variant="body2" color="textSecondary">
                        {step.location}
                      </Typography>
                    )}
                  </>
                ) : index === currentStep + 1 ? (
                  // Next step: show a pulsing placeholder
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: '#ccc',
                      mb: 1,
                      mx: 'auto',
                      animation: 'pulse 1.2s infinite ease-in-out',
                    }}
                  />
                ) : null}
              </Box>

              {/* Connector line between steps */}
              {index < steps.length - 1 && index < currentStep + 1 && (
                <Box
                  sx={{
                    height: isSmallScreen ? 24 : 3,
                    width: isSmallScreen ? 3 : 40,
                    backgroundColor: index >= currentStep ? '#ccc' : theme.palette.primary.main,
                    mx: isSmallScreen ? 'auto' : 1,
                    my: isSmallScreen ? 1 : 'auto',
                    borderRadius: 1,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </Box>
      </Box>

      {/* Form for updating the status of a step */}
      <Box sx={{ maxWidth: 400, mx: 'auto', mt: 5, minHeight: '40vh' }}>
        {/* Dropdown to select which milestone to update */}
        <TextField
          select
          label="Select Milestone"
          value={stepIndex}
          onChange={(e) => setStepIndex(Number(e.target.value))}
          fullWidth
          margin="normal"
        >
          {steps.map((step, index) => (
            <MenuItem key={index} value={index}>
              {step.label}
            </MenuItem>
          ))}
        </TextField>

        {/* Date input */}
        <TextField
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />

        {/* Location input */}
        <TextField
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          fullWidth
          margin="normal"
        />

        {/* Submit button */}
        <Button variant="contained" color="primary" fullWidth onClick={handleSubmit} sx={{ mt: 2 }}>
          Update Status
        </Button>
      </Box>
    </>
  );
}