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
} from "@mui/material";
import { 
  CheckCircle, 
  LocationOn, 
  Schedule,
} from "@mui/icons-material";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { styled } from "@mui/material/styles";
import { JsonRpcProvider, Contract } from "ethers";
import axios from "axios";
import BackButton from "../../Elements/BackButton/BackButton";
import {
  TRACE_CONTRACT_ADDRESS,
  TRACE_CONTRACT_ABI,
  RPC_URL,
} from "../../../constants/constants";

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

// Simple step icon component
function CustomStepIcon(props) {
  const { active, completed } = props;
  const theme = useTheme();

  const color = completed ? theme.palette.success.main :
    active ? theme.palette.primary.main : theme.palette.grey[400];

  return (
    <CheckCircle 
      sx={{ 
        color: color,
        fontSize: 40,
        transition: "all 0.3s ease",
      }} 
    />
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
  const [contract, setContract] = useState(null);

  useEffect(() => {
    initializeBlockchain();
  }, []);

  useEffect(() => {
    if (contract && id) {
      fetchData();
    }
  }, [contract, id]);

  // Initialize blockchain connection
  const initializeBlockchain = async () => {
    try {
      const web3Provider = new JsonRpcProvider(RPC_URL);
      
      // Test connection
      await web3Provider.getNetwork();
      
      // Initialize contract
      const traceContract = new Contract(
        TRACE_CONTRACT_ADDRESS,
        TRACE_CONTRACT_ABI,
        web3Provider
      );

      setContract(traceContract);
    } catch (error) {
      setError("Failed to connect to blockchain. Make sure your local blockchain is running.");
    }
  };

  // Fetch product info and trace data
  const fetchData = async () => {
    setLoading(true);
    setError("");

    try {
      // Get product info from database
      const productResponse = await axios.get(`http://localhost:8000/api/products/${id}`);
      setItem(productResponse.data);

      // Get trace data from blockchain
      await fetchBlockchainData(id);
    } catch (error) {
      setError("Failed to fetch product information.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch trace data from blockchain
  const fetchBlockchainData = async (productId) => {
    if (!contract) return;

    try {
      // Get trace count
      const traceCount = await contract.getTraceCount(productId);
      const count = Number(traceCount);

      if (count === 0) {
        setSteps([]);
        return;
      }

      // Fetch all trace steps
      const tracePromises = [];
      for (let i = 0; i < count; i++) {
        tracePromises.push(contract.getTraceStep(productId, i));
      }

      const traceResults = await Promise.all(tracePromises);

      // Transform blockchain data to UI format
      const formattedSteps = traceResults.map((result, index) => {
        const [location, status, timestamp] = result;
        const date = new Date(Number(timestamp) * 1000);

        return {
          label: status,
          location: location,
          status: status,
          description: `${status} at ${location}`,
          date: date.toLocaleString(),
          timestamp: date.getTime(),
          stepNumber: index + 1,
          isBlockchainVerified: true,
        };
      });

      setSteps(formattedSteps);
    } catch (error) {
      // Don't show error for products with no trace data
      setSteps([]);
    }
  };

  // Get transaction hash for blockchain explorer
  const openBlockchainExplorer = async (stepIndex) => {
    try {
      const filter = contract.filters.TraceInfoAdded(id);
      const events = await contract.queryFilter(filter);
      
      if (events[stepIndex]) {
        const explorerUrl = `https://etherscan.io/tx/${events[stepIndex].transactionHash}`;
        window.open(explorerUrl, '_blank');
      }
    } catch (error) {
      console.error("Could not open blockchain explorer");
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <LinearProgress sx={{ mb: 2 }} />
        <Typography>Loading product information...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <BackButton sx={{ width: "auto", mt: 2 }} />
      </Box>
    );
  }

  if (!item) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <Typography fontSize={40} color="textSecondary">
          Product not found.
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
        variant="h4"
        sx={{ textAlign: "center", mb: 4 }}
      >
        Product Journey Details
      </Typography>

      {/* Product Information */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, margin: 2, alignItems: "center" }}>
        <Box maxWidth={250} maxHeight={250} p={1} borderRadius={5} border="1px solid #89B35C">
          <Img src={item.img || "/images/default-product.jpg"} alt={item.name} />
        </Box>
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h5" sx={{ mb: 1 }}>
            {item.name}
          </Typography>
          <Typography variant="h6" color="text.secondary">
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
          <Box sx={{ textAlign: "center" }}>
            <Alert severity="info">
              This product has no traceability information recorded on the blockchain yet.
            </Alert>
          </Box>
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
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: isSmallScreen ? 'flex-start' : 'center', mt: 1 }}>
                        <LocationOn fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
                          {step.location}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: isSmallScreen ? 'flex-start' : 'center', mt: 0.5 }}>
                        <Schedule fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                          {step.date}
                        </Typography>
                      </Box>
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