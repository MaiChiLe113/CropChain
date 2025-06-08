/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: SupplyChainFlow.js
 * - Description: the flow of supply chain management in Trace product page
 */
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
} from "@mui/material";

import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import steps from "../../../Data/SupplyData";
import BackButton from "../../Elements/BackButton/BackButton";
import ProductsData from "../../../Data/ProductData";

const Img = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover", // Ensures proper scaling
  margin: "auto",
  display: "flex",
});

const ColorConnector = styled(StepConnector, {
  shouldForwardProp: (prop) => prop !== "orientation",
})(({ theme, orientation }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`& .${stepConnectorClasses.line}`]: {
    border: 0,
    borderRadius: 1,
    backgroundColor: theme.palette.primary.main,
    ...(orientation === "vertical"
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
  const color = completed || active ? theme.palette.primary.main : "#ccc";

  return (
    <Box
      sx={{
        backgroundColor: color,
        borderRadius: "50%",
        p: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        width: 32,
        height: 32,
      }}
    >
      {currentIcon}
    </Box>
  );
}

// Main component
export default function ResponsiveSupplyChainStepper({ id = 3 }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const currentStep = steps.length - 1; // Assume all steps are completed
  const item = ProductsData.find((product) => product.id === Number(id));

  return (
    <>
      <BackButton sx={{ width: "auto" }} />
      <Typography
        className="Title"
        variant="h4"
        fontSize={40}
        sx={{ textAlign: "center" }}
      >
        Product Journey Details
      </Typography>

      <Box
        sx={{
          width: "100%",
          overflowX: "auto",
          p: 2,
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
          margin={4}
        >
          <Box
            maxWidth={250}
            maxHeight={250}
            p={1}
            borderRadius={5}
            border="1px solid #89B35C"
          >
            <Img src={item.image} fit="contain" />
          </Box>
          <Box>
            <Typography variant="h5" fontSize={30}>
              {item.title}
            </Typography>
            <Typography variant="h6" fontSize={20}>
              {item.type}
            </Typography>
            <Typography variant="h6" fontSize={20}>
              3.8 {item.unit}
            </Typography>
          </Box>
        </Box>
        <Stepper
          activeStep={currentStep}
          orientation={isSmallScreen ? "vertical" : "horizontal"}
          connector={
            <ColorConnector
              orientation={isSmallScreen ? "vertical" : "horizontal"}
            />
          }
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
