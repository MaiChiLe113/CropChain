import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
  styled,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import BackButton from "../../Elements/BackButton/BackButton";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
import { BrowserProvider, JsonRpcProvider, Contract } from 'ethers';
import { TRACE_CONTRACT_ADDRESS, TRACE_CONTRACT_ABI } from "../../../constants/constants";

const Img = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  margin: "auto",
  display: "flex",
});

// Predefined supply chain stages
const SUPPLY_CHAIN_STAGES = [
  "Primary Producer",
  "Processing", 
  "Transportation",
  "Distribution",
  "Market"
];

export default function UpdateStatus() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  // Get product ID from URL params or search params
  const productId = id || searchParams.get('id') || searchParams.get('product_id');

  // Basic state
  const [item, setItem] = useState(null);
  const [date, setDate] = useState(new Date());
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState([]);

  // State management
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isProductInMarket, setIsProductInMarket] = useState(false);

  // MetaMask state (only for writing)
  const [showConnectWallet, setShowConnectWallet] = useState(false);
  const [transactionHash, setTransactionHash] = useState("");
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingTraceData, setPendingTraceData] = useState(null);

  useEffect(() => {
    if (productId) {
      fetchData();
    } else {
      setErrorMessage("No product ID provided");
    }
  }, [productId]);

  // Read trace steps from blockchain (no MetaMask needed)
  const getAllTraceSteps = async (productId) => {
    console.log("Fetching trace steps for product:", productId);
    
    try {
      const provider = new JsonRpcProvider("http://localhost:8545");
      const contract = new Contract(TRACE_CONTRACT_ADDRESS, TRACE_CONTRACT_ABI, provider);
      
      const count = await contract.getTraceCount(productId);
      const traceCount = Number(count);
      
      if (traceCount === 0) {
        return [];
      }

      const steps = [];
      for (let i = 0; i < traceCount; i++) {
        const [location, status, timestamp] = await contract.getTraceStep(productId, i);
        
        steps.push({
          label: status,
          location,
          status,
          description: `${status} at ${location}`,
          date: new Date(Number(timestamp) * 1000).toLocaleString(),
          timestamp: Number(timestamp) * 1000,
          stepNumber: i + 1,
          isBlockchainVerified: true
        });
      }

      return steps;

    } catch (error) {
      // Handle ALL errors by returning empty array
      console.log("Smart contract error (expected for products with no trace data):", error.message);
      return []; // Always return empty array, never throw
    }
  };

  // Write to blockchain (requires MetaMask)
  const addTraceInfoToBlockchain = async (productId, location, status, timestamp) => {
    try {
      if (!window.ethereum) {
        throw new Error("MetaMask not found. Please install MetaMask.");
      }

      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new Contract(TRACE_CONTRACT_ADDRESS, TRACE_CONTRACT_ABI, signer);

      const unixTimestamp = Math.floor(timestamp / 1000);
      
      const tx = await contract.addTraceInfo(
        productId,
        location,
        status,
        unixTimestamp
      );
      
      console.log("Transaction sent:", tx.hash);
      
      const receipt = await tx.wait();
      console.log("Transaction confirmed:", receipt.hash);
      
      return {
        success: true,
        transactionHash: receipt.hash,
        blockNumber: receipt.blockNumber
      };
    } catch (error) {
      console.error("Error adding trace info:", error);
      throw new Error(`Failed to add trace information: ${error.message}`);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch product data from database
      const apiData = await axios.get(`http://localhost:8000/api/products/${productId}`);
      setItem(apiData.data);

      // Fetch blockchain trace steps (no wallet needed)
      const traceSteps = await getAllTraceSteps(parseInt(productId));
      setSteps(traceSteps);

      // Check if product has reached market
      const hasMarketStage = traceSteps.some(step =>
        step.label.toLowerCase().includes('market')
      );
      setIsProductInMarket(hasMarketStage);

    } catch (error) {
      console.error("Error fetching product: ", error);
      // Only set error for product fetch issues, not blockchain trace issues
      if (error.response || error.message.includes("products")) {
        setErrorMessage("Failed to fetch product data");
      }
    } finally {
      setLoading(false);
    }
  };

  // Form validation
  const validateForm = () => {
    const errors = {};

    if (!status.trim()) {
      errors.status = "Status is required";
    }

    if (!location.trim()) {
      errors.location = "Location is required";
    }

    if (!date) {
      errors.date = "Date is required";
    } else if (date > new Date()) {
      errors.date = "Date cannot be in the future";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitClick = async () => {
    // Reset messages
    setSuccessMessage("");
    setErrorMessage("");

    // Validate form
    if (!validateForm()) {
      return;
    }

    // Check if MetaMask is available
    if (!window.ethereum) {
      setShowConnectWallet(true);
      return;
    }

    // Prepare trace data for confirmation
    const traceData = {
      productId: parseInt(productId),
      location: location.trim(),
      status: status.trim(),
      timestamp: date.getTime(),
      description: description.trim() || `${status} at ${location}`
    };

    setPendingTraceData(traceData);
    setShowConfirmDialog(true);
  };

  const handleConfirmSubmit = async () => {
    setShowConfirmDialog(false);
    setSubmitLoading(true);
    setTransactionHash("");

    try {
      // Add trace info to smart contract
      const result = await addTraceInfoToBlockchain(
        pendingTraceData.productId,
        pendingTraceData.location,
        pendingTraceData.status,
        pendingTraceData.timestamp
      );

      if (result.success) {
        setSuccessMessage(`Trace information added to blockchain! TX: ${formatTxHash(result.transactionHash)}`);
        setTransactionHash(result.transactionHash);

        // Check if this is market stage and trigger database update
        const isMarketStage = pendingTraceData.status.toLowerCase().includes('market');
        
        if (isMarketStage && !isProductInMarket) {
          await uploadProductToMarket();
        }

        // Refresh blockchain data
        const updatedSteps = await getAllTraceSteps(parseInt(productId));
        setSteps(updatedSteps);

        // Reset form
        resetForm();

        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage("");
          setTransactionHash("");
        }, 5000);
      }

    } catch (error) {
      console.error("Error adding trace to blockchain:", error);
      setErrorMessage(`Blockchain transaction failed: ${error.message}`);
    } finally {
      setSubmitLoading(false);
      setPendingTraceData(null);
    }
  };

  const uploadProductToMarket = async () => {
    try {
      const response = await axios.post(`http://localhost:8000/api/upload-to-market/${productId}`);
      
      if (response.data.success) {
        setSuccessMessage(prev => prev + " Product uploaded to market!");
        setIsProductInMarket(true);
      }
    } catch (error) {
      console.warn("Failed to upload to market database:", error);
    }
  };

  const resetForm = () => {
    setStatus("");
    setDate(new Date());
    setLocation("");
    setDescription("");
    setFormErrors({});
  };

  const getNextSuggestedStage = () => {
    const completedStages = steps.map(step => step.label);
    for (const stage of SUPPLY_CHAIN_STAGES) {
      if (!completedStages.includes(stage)) {
        return stage;
      }
    }
    return "";
  };

  const formatTxHash = (hash) => {
    if (!hash) return '';
    return `${hash.substring(0, 6)}...${hash.substring(hash.length - 4)}`;
  };

  if (!productId) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <Typography fontSize={40} color="textSecondary">
          No product ID provided.
        </Typography>
        <BackButton sx={{ width: "auto", mt: 2 }} />
      </Box>
    );
  }

  if (loading) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading product information...</Typography>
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

  return (
    <>
      <BackButton sx={{ width: "auto" }} />
      <Typography
        className="Title"
        variant="h4"
        fontSize={40}
        sx={{ textAlign: "center", mb: 4 }}
      >
        Update Product Status
      </Typography>

      {/* Success/Error Messages */}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      {showConnectWallet && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          MetaMask is required to add trace information to the blockchain. Please install MetaMask and refresh the page.
        </Alert>
      )}

      {/* Product Information */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          margin: 2,
          alignItems: "center",
        }}
      >
        <Box
          maxWidth={250}
          maxHeight={250}
          p={1}
          borderRadius={5}
          border="1px solid #89B35C"
        >
          <Img src={item.img || "/images/default-product.jpg"} alt={item.name} />
        </Box>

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

      {/* Current Blockchain Trace Steps */}
      {steps.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ mb: 2, textAlign: "center" }}>
            Blockchain Supply Chain History:
          </Typography>
          {steps.map((step, index) => (
            <Card key={index} sx={{ mb: 1, maxWidth: 600, mx: "auto" }}>
              <CardContent sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" color="primary">
                      {step.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      📍 {step.location}
                    </Typography>
                    <Typography variant="body2">
                      {step.description}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      🕐 {step.date}
                    </Typography>
                  </Box>
                  <Chip
                    label="✓ Blockchain"
                    size="small"
                    color="success"
                    variant="filled"
                  />
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Progress Indicator */}
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography variant="h4" sx={{ mb: 1 }}>
          Supply Chain Progress:
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
          {SUPPLY_CHAIN_STAGES.map((stage) => {
            const isCompleted = steps.some(step => step.label === stage);
            return (
              <Chip
                key={stage}
                label={stage}
                color={isCompleted ? "success" : "default"}
                variant={isCompleted ? "filled" : "outlined"}
                size="small"
              />
            );
          })}
        </Box>
      </Box>

      {/* Form for updating status */}
      <Box sx={{ maxWidth: 500, mx: "auto", mt: 3 }}>
        <TextField
          select
          label="Supply Chain Stage"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          fullWidth
          margin="normal"
          error={!!formErrors.status}
          helperText={formErrors.status || `Suggested next: ${getNextSuggestedStage()}`}
        >
          {SUPPLY_CHAIN_STAGES.map((stage) => (
            <MenuItem key={stage} value={stage}>
              {stage}
              {steps.some(step => step.label === stage) && " ✓"}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          fullWidth
          margin="normal"
          error={!!formErrors.location}
          helperText={formErrors.location}
          placeholder="e.g., Hanoi Processing Center, Da Lat Farm"
        />

        <TextField
          label="Description (Optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth
          margin="normal"
          multiline
          rows={2}
          placeholder="Additional details about this stage..."
        />

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DateTimePicker
            label="Event Date And Time"
            value={date}
            onChange={(newValue) => setDate(newValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                margin="normal"
                error={!!formErrors.date}
                helperText={formErrors.date}
              />
            )}
          />
        </LocalizationProvider>

        <Alert severity="info" sx={{ mt: 2 }}>
          💡 This information will be stored permanently on the blockchain. MetaMask is required for this transaction.
        </Alert>

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmitClick}
          disabled={submitLoading}
          sx={{ mt: 3, py: 1.5, marginBottom: 10 }}
        >
          {submitLoading ? (
            <>
              <CircularProgress size={20} sx={{ mr: 1 }} />
              Processing Blockchain Transaction...
            </>
          ) : (
            "🔗 Add to Blockchain"
          )}
        </Button>
      </Box>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onClose={() => setShowConfirmDialog(false)}>
        <DialogTitle>Confirm Blockchain Transaction</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Add this trace information to the blockchain:
          </Typography>
          
          {pendingTraceData && (
            <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
              <Typography variant="body2"><strong>Status:</strong> {pendingTraceData.status}</Typography>
              <Typography variant="body2"><strong>Location:</strong> {pendingTraceData.location}</Typography>
              <Typography variant="body2"><strong>Date:</strong> {new Date(pendingTraceData.timestamp).toLocaleString()}</Typography>
            </Box>
          )}

          <Alert severity="info" sx={{ mt: 2 }}>
            This will require MetaMask to sign the transaction.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowConfirmDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleConfirmSubmit} 
            variant="contained" 
            disabled={submitLoading}
          >
            Confirm & Submit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}