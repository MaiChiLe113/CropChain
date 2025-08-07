/**
 * SupplyChainFlow.js - Reads from database for fast performance
 * Blockchain verification available via transaction hashes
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
  Button,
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
  const [blockchainVerified, setBlockchainVerified] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, [id]);

  // Fast database read (no blockchain connection needed)
  const fetchAllData = async () => {
    setLoading(true);
    setError("");

    try {
      // Fetch product information from database
      const productResponse = await axios.get(`http://localhost:8000/api/products/${id}`);
      setItem(productResponse.data);

      // Fetch trace steps from database (fast)
      const traceResponse = await axios.get(`http://localhost:8000/api/trace/${id}`);
      const traceSteps = traceResponse.data.trace_steps || [];

      // Transform database data to UI format
      const formattedSteps = traceSteps.map((step, index) => ({
        label: step.stage,
        location: step.location,
        status: step.stage,
        description: step.description || `${step.stage} at ${step.location}`,
        date: new Date(step.timestamp).toLocaleString(),
        timestamp: new Date(step.timestamp).getTime(),
        stepNumber: index + 1,
        index: index,
        organization: step.organization,
        blockchainHash: step.blockchain_hash,
        blockNumber: step.block_number,
        isBlockchainSynced: step.is_blockchain_synced,
        isMarketStage: step.is_market_milestone || step.stage.toLowerCase().includes('market')
      }));

      setSteps(formattedSteps);
      
      // Check if any steps are blockchain verified
      const hasBlockchainData = formattedSteps.some(step => step.isBlockchainSynced);
      setBlockchainVerified(hasBlockchainData);

    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to fetch product or trace information");
    } finally {
      setLoading(false);
    }
  };

  const formatTxHash = (hash) => {
    if (!hash) return '';
    return `${hash.substring(0, 6)}...${hash.substring(hash.length - 4)}`;
  };

  const openBlockchainExplorer = (hash) => {
    // Open blockchain explorer (adjust URL for your network)
    const explorerUrl = `https://etherscan.io/tx/${hash}`; // Change for your network
    window.open(explorerUrl, '_blank');
  };

  if (loading) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <LinearProgress sx={{ mb: 2 }} />
        <Typography>Loading product information...</Typography>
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
        {blockchainVerified && (
          <Chip 
            label=" Blockchain Verified" 
            color="success" 
            size="small" 
            sx={{ ml: 2 }} 
          />
        )}
      </Typography>

      {/* Data Source Info */}
      <Box sx={{ textAlign: "center", mb: 2 }}>
        <Alert severity="info" sx={{ maxWidth: 600, mx: "auto" }}>
           Data loaded from database for fast performance. 
          {blockchainVerified && " Blockchain verification available via transaction hashes."}
        </Alert>
      </Box>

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
              Origin: {item.origin}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Supply Chain Journey */}
      <Box sx={{ width: "100%", mt: 4 }}>
        {steps.length === 0 ? (
          <Typography fontSize={30} color="textSecondary" sx={{ mt: 2, textAlign: "center" }}>
            This product has no traceability information recorded yet.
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
                      {step.organization && (
                        <Typography variant="body2" color="text.secondary">
                         {step.organization}
                        </Typography>
                      )}
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {step.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                         {step.date}
                      </Typography>
                      
                      {/* Blockchain verification */}
                      <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: isSmallScreen ? 'flex-start' : 'center' }}>
                        {step.isBlockchainSynced ? (
                          <Chip 
                            label="Database Record" 
                            size="small" 
                            color="info" 
                            variant="outlined"
                          />
                        ) : (
                          <Chip
                            label=" Not Verified"
                            size="small"
                            color="error"
                            variant="outlined"
                          />
                        )}
                      </Box>
                      
                      {/* Transaction hash (if available) */}
                      {step.blockchainHash && (
                        <Box sx={{ mt: 0.5 }}>
                          <Button
                            size="small"
                            variant="text"
                            onClick={() => openBlockchainExplorer(step.blockchainHash)}
                            sx={{ fontSize: '0.7rem', p: 0, minWidth: 'auto' }}
                          >
                             TX: {formatTxHash(step.blockchainHash)}
                          </Button>
                        </Box>
                      )}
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