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
import { Link } from "react-router-dom";
import axios from "axios";
import { BrowserProvider, Contract } from 'ethers';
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

  // Dialog state
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingTraceData, setPendingTraceData] = useState(null);
  const [transactionHash, setTransactionHash] = useState("");

  useEffect(() => {
    if (productId) {
      fetchData();
    } else {
      setErrorMessage("No product ID provided");
    }
  }, [productId]);

  // Write to blockchain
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
      
      console.log("Blockchain transaction sent:", tx.hash);
      
      const receipt = await tx.wait();
      console.log("Blockchain transaction confirmed:", receipt.hash);
      
      return {
        success: true,
        transactionHash: receipt.hash,
        blockNumber: receipt.blockNumber
      };
    } catch (error) {
      console.error("Blockchain error:", error);
      throw new Error(`Blockchain transaction failed: ${error.message}`);
    }
  };

  // Sync blockchain data to database
  const syncToDatabase = async (traceData, blockchainResult) => {
    try {
      const syncData = {
        product_id: traceData.productId,
        stage: traceData.status,
        location: traceData.location,
        timestamp: new Date(traceData.timestamp).toISOString(),
        description: traceData.description,
        blockchain_hash: blockchainResult.transactionHash,
        block_number: blockchainResult.blockNumber,
        is_blockchain_synced: true
      };

      const response = await axios.post('http://localhost:8000/api/trace/sync-from-blockchain', syncData);
      
      if (response.status === 200 || response.status === 201) {
        console.log("✅ Successfully synced to database");
        return true;
      }
    } catch (error) {
      console.error("❌ Database sync failed:", error);
      // Don't throw - blockchain succeeded, database sync is secondary
      return false;
    }
  };

  // Read trace steps from database (fast)
  const fetchTraceStepsFromDatabase = async (productId) => {
    try {
      const response = await axios.get(`http://localhost:8000/api/trace/${productId}`);
      return response.data.trace_steps || [];
    } catch (error) {
      console.error("Error fetching from database:", error);
      return [];
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch product data
      const apiData = await axios.get(`http://localhost:8000/api/products/${productId}`);
      setItem(apiData.data);

      // Fetch trace steps from database (fast)
      const traceSteps = await fetchTraceStepsFromDatabase(parseInt(productId));
      
      const formattedSteps = traceSteps.map((step, index) => ({
        label: step.stage,
        location: step.location,
        status: step.stage,
        description: step.description,
        date: new Date(step.timestamp).toLocaleString(),
        timestamp: new Date(step.timestamp).getTime(),
        stepNumber: index + 1,
        blockchainHash: step.blockchain_hash,
        isBlockchainSynced: step.is_blockchain_synced
      }));

      setSteps(formattedSteps);

      // Check if product has reached market
      const hasMarketStage = formattedSteps.some(step =>
        step.label.toLowerCase().includes('market')
      );
      setIsProductInMarket(hasMarketStage);

    } catch (error) {
      console.error("Error fetching product:", error);
      setErrorMessage("Failed to fetch product data");
    } finally {
      setLoading(false);
    }
  };

  // Form validation
  const validateForm = () => {
    const errors = {};
    if (!status.trim()) errors.status = "Status is required";
    if (!location.trim()) errors.location = "Location is required";
    if (!date) errors.date = "Date is required";
    else if (date > new Date()) errors.date = "Date cannot be in the future";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitClick = async () => {
    setSuccessMessage("");
    setErrorMessage("");

    if (!validateForm()) return;

    // Check MetaMask
    if (!window.ethereum) {
      setErrorMessage("MetaMask is required to add trace information to the blockchain.");
      return;
    }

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
      // Step 1: Write to blockchain (immutable record)
      const blockchainResult = await addTraceInfoToBlockchain(
        pendingTraceData.productId,
        pendingTraceData.location,
        pendingTraceData.status,
        pendingTraceData.timestamp
      );

      if (blockchainResult.success) {
        setTransactionHash(blockchainResult.transactionHash);
        
        // Step 2: Auto-sync to database (for fast reads)
        const syncSuccess = await syncToDatabase(pendingTraceData, blockchainResult);
        
        if (syncSuccess) {
          setSuccessMessage(`Trace information added to blockchain and synced to database! TX: ${formatTxHash(blockchainResult.transactionHash)}`);
        } else {
          setSuccessMessage(`Trace information added to blockchain! TX: ${formatTxHash(blockchainResult.transactionHash)}. Database sync will retry automatically.`);
        }

        // Step 3: Handle market stage
        const isMarketStage = pendingTraceData.status.toLowerCase().includes('market');
        if (isMarketStage && !isProductInMarket) {
          await uploadProductToMarket();
        }

        // Step 4: Refresh data
        await fetchData();
        resetForm();

        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage("");
          setTransactionHash("");
        }, 5000);
      }

    } catch (error) {
      console.error("Error in trace submission:", error);
      setErrorMessage(`Failed to add trace information: ${error.message}`);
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
      console.warn("Failed to upload to market:", error);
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
    return SUPPLY_CHAIN_STAGES.find(stage => !completedStages.includes(stage)) || "";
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

      {/* Product Information */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, margin: 2, alignItems: "center" }}>
        <Box maxWidth={250} maxHeight={250} p={1} borderRadius={5} border="1px solid #89B35C">
          <Img src={item.img || "/images/default-product.jpg"} alt={item.name} />
        </Box>
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h5" fontSize={30}>{item.name}</Typography>
          <Typography variant="h6" fontSize={20}>{item.type}</Typography>
          {item.origin && (
            <Typography variant="body1" sx={{ mt: 1 }}>Origin: {item.origin}</Typography>
          )}
        </Box>
      </Box>

      {/* Current Trace Steps */}
      {steps.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ mb: 2, textAlign: "center" }}>
            Supply Chain History:
          </Typography>
          {steps.map((step, index) => (
            <Card key={index} sx={{ mb: 1, maxWidth: 600, mx: "auto" }}>
              <CardContent sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" color="primary">{step.label}</Typography>
                    <Typography variant="body2" color="text.secondary">📍 {step.location}</Typography>
                    <Typography variant="body2">{step.description}</Typography>
                    <Typography variant="caption" color="text.secondary">🕐 {step.date}</Typography>
                    {step.blockchainHash && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                        🔗 TX: {formatTxHash(step.blockchainHash)}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Progress Indicator */}
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography variant="h4" sx={{ mb: 1 }}>Supply Chain Progress:</Typography>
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

      {/* Form for updating status - Only show if not in market */}
      {!isProductInMarket && (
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
                {stage}{steps.some(step => step.label === stage) && " ✓"}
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
              " Add Milestone"
            )}
          </Button>
        </Box>
      )}

      {/* Journey Complete Message */}
      {isProductInMarket && (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 3, textAlign: "center" }}>
          <Alert severity="success" sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>
              🎯 Supply Chain Journey Complete!
            </Typography>
            <Typography variant="body2">
              This product has successfully completed all supply chain stages and is now available in the market.
              <br />
              <strong>No further updates can be made.</strong>
            </Typography>
          </Alert>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Consumers can now view the complete traceability journey using the product ID: <strong>{productId}</strong>
          </Typography>
        </Box>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onClose={() => setShowConfirmDialog(false)}>
        <DialogTitle>Confirm Blockchain Transaction</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Add this trace information to blockchain:
          </Typography>
          
          {pendingTraceData && (
            <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
              <Typography variant="body2"><strong>Status:</strong> {pendingTraceData.status}</Typography>
              <Typography variant="body2"><strong>Location:</strong> {pendingTraceData.location}</Typography>
              <Typography variant="body2"><strong>Date:</strong> {new Date(pendingTraceData.timestamp).toLocaleString()}</Typography>
            </Box>
          )}

          <Alert severity="info" sx={{ mt: 2 }}>
            This will create an immutable blockchain record and sync to database for fast access.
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