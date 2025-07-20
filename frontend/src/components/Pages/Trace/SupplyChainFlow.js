/**
 * Simplified SupplyChainFlow.js - Clean design with big central image
 * Shows basic supply chain journey from database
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
  LinearProgress,
} from "@mui/material";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import { styled } from "@mui/material/styles";
import BackButton from "../../Elements/BackButton/BackButton";

const Img = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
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

// Custom step icon component
function CustomStepIcon(props) {
  const { active, completed, icon } = props;
  const theme = useTheme();

  const getStepIcon = (stepNumber) => {
    const icons = {
      1: "🌱", // Primary Producer
      2: "🏭", // Processing
      3: "🚛", // Transportation
      4: "📦", // Distribution
      5: "🏪", // Market
    };
    return icons[stepNumber] || "📍";
  };

  const color = completed ? theme.palette.success.main :
    active ? theme.palette.primary.main : "#ccc";

  return (
    <Box
      sx={{
        backgroundColor: color,
        borderRadius: "50%",
        width: 40,
        height: 40,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "20px",
        color: "#fff",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
        transition: "all 0.3s ease",
      }}
    >
      {getStepIcon(icon)}
    </Box>
  );
}

export default function SupplyChainFlow() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAllData();
  }, [id]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Fetch product information
      const productResponse = await axios.get(`http://localhost:8000/api/products/${id}`);
      setItem(productResponse.data);

      // Fetch trace steps from database
      const traceResponse = await axios.get(`http://localhost:8000/api/trace/${id}`);
      const traceSteps = traceResponse.data.map((step, index) => ({
        label: step.stage,
        location: step.location,
        organization: step.organization,
        description: step.description,
        date: new Date(step.timestamp).toLocaleString(),
        timestamp: new Date(step.timestamp).getTime(),
        stepNumber: index + 1,
        isMarketStage: step.is_market_milestone,
        qualityMetrics: step.quality_metrics || {}
      }));

      traceSteps.sort((a, b) => a.timestamp - b.timestamp);
      setSteps(traceSteps);

    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to fetch product information");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <LinearProgress sx={{ mb: 2 }} />
        <Typography>Loading supply chain information...</Typography>
      </Box>
    );
  }

  if (error || !item) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <Typography fontSize={40} color="textSecondary">
          {error || "Product not found."}
        </Typography>
        <BackButton sx={{ width: "auto", mt: 2 }} />
      </Box>
    );
  }

  const currentStep = steps.length - 1;

  return (
    <>
      <BackButton sx={{ width: "auto" }} />
      <Typography
        className="Title"
        variant="h4"
        fontSize={40}
        sx={{ textAlign: "center", mb: 2 }}
      >
        Product Journey Details
      </Typography>

      {/* Product Information with Big Image - Simple Layout */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          margin: 2,
        }}
      >
        {/* Big Central Image */}
        <Box
          maxWidth={250}
          maxHeight={250}
          p={1}
          borderRadius={5}
          border="1px solid #89B35C"
          mx="auto"
        >
          <Img src={item.img || "/images/default-product.jpg"} alt={item.name} />
        </Box>

        {/* Product Info */}
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h5" fontSize={30}>
            {item.name}
          </Typography>
          <Typography variant="h6" fontSize={20}>
            {item.type}
          </Typography>
          {item.origin && (
            <Typography variant="body1" sx={{ mt: 1 }}>
              📍 Origin: {item.origin}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Supply Chain Journey */}
      <Box sx={{ width: "100%", mt: 4 }}>
        {steps.length === 0 ? (
          <Typography fontSize={30} color="textSecondary" sx={{ mt: 2, textAlign: "center" }}>
            This product has not been updated with traceability information.
          </Typography>
        ) : (
          <Box sx={{ width: "100%" }}>
            <Typography variant="h5" sx={{ mb: 3, textAlign: "center" }}>
              Supply Chain Journey
            </Typography>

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
                    <Box sx={{ textAlign: isSmallScreen ? "left" : "center" }}>
                      <Typography variant="h6" fontWeight="bold" color="primary">
                        {step.label}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {step.location}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {step.organization}
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {step.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {step.date}
                      </Typography>
                    </Box>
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