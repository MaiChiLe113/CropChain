import React from 'react';
import {
  Stepper,
  Step,
  StepLabel,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  StepConnector,
  stepConnectorClasses,
} from '@mui/material';
import Button from "@mui/material/Button";
import { styled } from '@mui/material/styles';
import { useNavigate } from "react-router-dom";

import steps from '../../Data/SupplyData';



const ColorConnector = styled(StepConnector, {
  shouldForwardProp: (prop) => prop !== 'orientation',
})(({ theme, orientation }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`& .${stepConnectorClasses.line}`]: {
    border: 0,
    borderRadius: 1,
    backgroundColor: theme.palette.primary.main,
    ...(orientation === 'vertical'
      ? {
          minHeight: 24,
          marginLeft: 16,
          width: 3,
        }
      : {
          height: 3,
        }),
  },
}));



// Custom icon component
function CustomStepIcon(props) {
    const { active, completed, icon } = props;
    const stepIndex = Number(icon) - 1;
    const currentIcon = steps[stepIndex]?.icon;

    const theme = useTheme();
    const color = completed || active ? theme.palette.primary.main : '#ccc';


  return (
    <Box
      sx={{
        backgroundColor: color,
        borderRadius: '50%',
        p: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        width: 32,
        height: 32,
      }}
    >
      {currentIcon}
    </Box>
  );
}

// Main component
export default function ResponsiveSupplyChainStepper() {
    const theme = useTheme();
    const navigate = useNavigate(); 
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
    const currentStep = steps.length - 1; // Assume all steps are completed

return (
    <>
    <Button variant="text" sx={{ width: "auto" }} onClick={() => navigate(-1)}>
    {" "}
    &lt; Back
    </Button>
    <Typography className="Title" variant="h4" fontSize={40} sx={{ textAlign: 'center', mb: 3 }}>
            Product Journey Details
    </Typography>
    <Box sx={{ width: '100%', overflowX: 'auto', p: 3, minHeight: '100vh', alignItems: 'center', display: 'flex', justifyContent: 'center' }}>

        <Stepper
        activeStep={currentStep}
        orientation={isSmallScreen ? 'vertical' : 'horizontal'}
        connector={<ColorConnector orientation={isSmallScreen ? 'vertical' : 'horizontal'} />}
        alternativeLabel={!isSmallScreen}
        >
            {steps.map((step, index) => (
                <Step key={index} completed={index <= currentStep}>
                    <StepLabel StepIconComponent={CustomStepIcon}>
                        <Typography fontWeight="bold">{step.label}</Typography>
                        <Typography variant="body2" color="textSecondary">
                            {step.date}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            {step.location}
                        </Typography>
                    </StepLabel>
                </Step>
            ))}
        </Stepper>
    </Box>
    </>
);
}
