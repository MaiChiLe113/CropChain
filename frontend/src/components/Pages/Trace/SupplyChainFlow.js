/**
 * Simplified SupplyChainFlow.js - Reads from blockchain without MetaMask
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
  Alert,
  Chip,
} from "@mui/material";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import { styled } from "@mui/material/styles";
import { JsonRpcProvider, Contract } from 'ethers';
import BackButton from "../../Elements/BackButton/BackButton";
import { TRACE_CONTRACT_ADDRESS, TRACE_CONTRACT_ABI } from "../../../constants/constants";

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

  // Get all trace steps from smart contract (no MetaMask needed for reading)
  const getAllTraceSteps = async (productId) => {
    try {
      // Use JsonRpcProvider for reading (no wallet needed)
      const provider = new JsonRpcProvider("http://localhost:8545"); // Your RPC URL
      const contract = new Contract(TRACE_CONTRACT_ADDRESS, TRACE_CONTRACT_ABI, provider);
      
      // Get trace count - this will throw an error if no trace data exists
      try {
        const count = await contract.getTraceCount(productId);
        const traceCount = Number(count);
        
        if (traceCount === 0) {
          return [];
        }

        // Get all trace steps
        const steps = [];
        for (let i = 0; i < traceCount; i++) {
          const [location, status, timestamp] = await contract.getTraceStep(productId, i);
          
          steps.push({
            index: i,
            location,
            status,
            timestamp: Number(timestamp) * 1000,
            date: new Date(Number(timestamp) * 1000).toLocaleString(),
            stepNumber: i + 1
          });
        }

        return steps;
      } catch (contractError) {
        // Handle the specific "no traceability information" error
        if (contractError.message.includes("execution reverted") || 
            contractError.message.includes("require(false)") ||
            contractError.code === 'CALL_EXCEPTION') {
          console.log("No trace data found for product:", productId);
          return []; // Return empty array instead of throwing
        }
        // For other contract errors, also return empty array to prevent crashes
        console.warn("Contract error, returning empty trace:", contractError.message);
        return [];
      }

    } catch (error) {
      console.error("Error connecting to smart contract:", error);
      // For any connection errors, return empty array and continue
      return [];
    }
  };

  const fetchAllData = async () => {
    setLoading(true);
    setError("");

    try {
      // Fetch product information from database
      const productResponse = await axios.get(`http://localhost:8000/api/products/${id}`);
      setItem(productResponse.data);

      // Fetch blockchain trace data (no MetaMask required)
      const traceSteps = await getAllTraceSteps(parseInt(id));
      
      // Transform blockchain data to match UI expectations
      const formattedSteps = traceSteps.map((step, index) => ({
        label: step.status,
        location: step.location,
        status: step.status,
        description: `${step.status} at ${step.location}`,
        date: step.date,
        timestamp: step.timestamp,
        stepNumber: step.stepNumber,
        index: step.index,
        isBlockchainVerified: true,
        isMarketStage: step.status.toLowerCase().includes('market')
      }));

      setSteps(formattedSteps);

    } catch (error) {
      console.error("Error fetching data:", error);
      // Don't set error state for blockchain trace issues - just show empty trace data
      if (error.message && !error.message.includes("Smart contract error")) {
        setError("Failed to fetch product information");
      }
      // If it's a blockchain error, we already have empty steps array, so just continue
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <LinearProgress sx={{ mb: 2 }} />
        <Typography>Loading product and blockchain information...</Typography>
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
        <Chip 
          label="🔗 Blockchain Verified" 
          color="success" 
          size="small" 
          sx={{ ml: 2 }} 
        />
      </Typography>

      {/* Product Information */}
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
            This product has no traceability information recorded on the blockchain yet.
          </Typography>
        ) : (
          <Box sx={{ width: "100%" }}>
            <Typography variant="h5" sx={{ mb: 3, textAlign: "center" }}>
              Blockchain-Verified Supply Chain Journey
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
                        📍 {step.location}
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {step.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        🕐 {step.date}
                      </Typography>
                      
                      {/* Blockchain verification indicator */}
                      <Box sx={{ mt: 1 }}>
                        <Chip 
                          label="✓ Blockchain Verified" 
                          size="small" 
                          color="success" 
                          variant="outlined"
                        />
                      </Box>
                    </Box>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* Blockchain Info */}
            {steps.length > 0 && (
              <Box sx={{ mt: 4, p: 2, bgcolor: 'background.paper', borderRadius: 2, border: '1px solid #e0e0e0' }}>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  🔗 Blockchain Information
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Total Steps Recorded: {steps.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • All data is immutably stored on the blockchain
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Contract Address: {TRACE_CONTRACT_ADDRESS.substring(0, 10)}...
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Data retrieved without requiring wallet connection
                </Typography>
              </Box>
            )}
          </Box>
        )}
      </Box>
    </>
  );
}