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
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

import { styled } from "@mui/material/styles";
//import steps from "../../../Data/SupplyData";
import BackButton from "../../Elements/BackButton/BackButton";
import ProductsData from "../../../Data/ProductData";

import { ethers } from "ethers";
import { TRACE_ABI } from "../../../constants/traceConstant";
import { TRACE_ADDRESS } from "../../../constants/traceConstant";
import { useNavigate } from "react-router-dom";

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
  const { active, completed } = props;
  //const stepIndex = Number(icon) - 1;
  //const currentIcon = steps[stepIndex]?.icon;

  const theme = useTheme();
  const color = completed || active ? theme.palette.primary.main : "#ccc";

  return (
    <Box
      // sx={{
      //   backgroundColor: color,
      //   borderRadius: "50%",
      //   p: 1,
      //   display: "flex",
      //   alignItems: "center",
      //   justifyContent: "center",
      //   color: "#fff",
      //   width: 32,
      //   height: 32,
      // }}
      sx={{
        backgroundColor: color,
        borderRadius: "50%",
        width: 16,
        height: 16,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontSize: 12,
        fontWeight: "bold",
        lineHeight: 1,
        textAlign: "center",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        transition: "background-color 0.3s ease",
      }}
    >
      {/* {currentIcon} */}
    </Box>
  );
}

// Main component
export default function ResponsiveSupplyChainStepper() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  //const item = ProductsData.find((product) => product.id === Number(id));
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [steps, setSteps] = useState([]);
  const currentStep = steps.length - 1; // Assume all steps are completed

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiData = await axios.get(
          `http://localhost:8000/api/products/${id}`
        );
        setItem(apiData.data);

        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(
          TRACE_ADDRESS,
          TRACE_ABI,
          provider
        );
        const count = await contract.getTraceCount(id);
        const traceSteps = [];
        for (let i = 0; i < count; i++) {
          const [location, status, time] = await contract.getTraceStep(id, i);
          traceSteps.push({
            label: status,
            location: location,
            date: new Date(Number(time) * 1000).toLocaleString(),
          });
        }
        setSteps(traceSteps);
      } catch (error) {
        console.error("error fetching product: ", error);
      }
    };
    fetchData();
  }, [id]);

  if (!item) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <Typography fontSize={40} color="textSecondary">
          Opps! This product does not exist.
        </Typography>
        <BackButton sx={{ width: "auto", mt: 2 }} />
      </Box>
    );
  }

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
          margin={2}
        >
          <Box
            maxWidth={250}
            maxHeight={250}
            p={1}
            borderRadius={5}
            border="1px solid #89B35C"
          >
            <Img src={item.img} fit="contain" />
          </Box>
          <Box>
            <Typography variant="h5" fontSize={30}>
              {item.name}
            </Typography>
            <Typography variant="h6" fontSize={20}>
              {item.type}
            </Typography>
            <Typography variant="h6" fontSize={20}>
              3.8 {item.unit}
            </Typography>
          </Box>
        </Box>
        {steps.length === 0 ? (
          <Typography fontSize={30} color="textSecondary" sx={{ mt: 2 }}>
            This product has not been updated with traceability information.
          </Typography>
        ) : (
          <Box sx={{ width: "100%", mt: 4 }}>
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
        )}
      </Box>
    </>
  );
}
