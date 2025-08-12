import React, { useState, useEffect, useCallback } from "react";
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Link } from "react-router-dom";
import BackButton from "../../Elements/BackButton/BackButton";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
import { JsonRpcProvider, Contract, Wallet } from "ethers";
import {TRACE_CONTRACT_ADDRESS, TRACE_CONTRACT_ABI, RPC_URL } from "../../../constants/constants";

const Img = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  margin: "auto",
  display: "flex",
});

const PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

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
  const [organization, setOrganization] = useState("");
  const [steps, setSteps] = useState([]);

  // Blockchain state
  const [contract, setContract] = useState(null);
  const [provider, setProvider] = useState(null);
  const [wallet, setWallet] = useState(null);

  // State management
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });
  const [isProductInMarket, setIsProductInMarket] = useState(false);

  // Dialog state
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingTraceData, setPendingTraceData] = useState(null);

  useEffect(() => {
    initializeBlockchain();
  }, []);

  useEffect(() => {
    if (productId && contract) {
      fetchData();
    } else if (productId && !contract) {
      setMessage({ type: "error", text: "Blockchain connection not ready" });
    } else {
      setMessage({ type: "error", text: "No product ID provided" });
    }
  }, [productId, contract]);

  const initializeBlockchain = async () => {
    try {
      const web3Provider = new JsonRpcProvider(RPC_URL);
      const network = await web3Provider.getNetwork();
      
      const web3Wallet = new Wallet(PRIVATE_KEY, web3Provider);
      setProvider(web3Provider);
      setWallet(web3Wallet);

      const contractCode = await web3Provider.getCode(TRACE_CONTRACT_ADDRESS);
      if (contractCode === '0x') {
        throw new Error(`No contract deployed at ${TRACE_CONTRACT_ADDRESS}`);
      }

      const traceContract = new Contract(
        TRACE_CONTRACT_ADDRESS,
        TRACE_CONTRACT_ABI,
        web3Wallet
      );

      setContract(traceContract);
    } catch (error) {
      setMessage({ type: "error", text: `Blockchain connection failed: ${error.message}` });
    }
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const apiData = await axios.get(`http://localhost:8000/api/products/${productId}`);
      setItem(apiData.data);
      await fetchBlockchainTraceData();
    } catch (error) {
      setMessage({ type: "error", text: "Failed to fetch product data" });
    } finally {
      setLoading(false);
    }
  }, [productId, contract]);

  const fetchBlockchainTraceData = async () => {
    if (!contract) return;

    try {
      let traceCount;
      try {
        traceCount = await contract.getTraceCount(productId);
      } catch (error) {
        if (error.reason === 'require(false)' || error.message.includes('no traceability information')) {
          setSteps([]);
          setIsProductInMarket(false);
          return;
        }
        throw error;
      }

      const count = Number(traceCount);
      if (count === 0) {
        setSteps([]);
        setIsProductInMarket(false);
        return;
      }

      const tracePromises = [];
      for (let i = 0; i < count; i++) {
        tracePromises.push(contract.getTraceStep(productId, i));
      }

      const traceResults = await Promise.all(tracePromises);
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
          organization: "",
        };
      });

      setSteps(formattedSteps);

      const hasMarketStage = formattedSteps.some(step =>
        step.label.toLowerCase().includes('market')
      );
      setIsProductInMarket(hasMarketStage);

    } catch (error) {
      setSteps([]);
      setIsProductInMarket(false);
    }
  };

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
    setMessage({ type: "", text: "" });

    if (!validateForm()) return;

    if (!contract || !wallet) {
      setMessage({ type: "error", text: "Blockchain connection not ready" });
      return;
    }

    const traceData = {
      productId: parseInt(productId),
      location: location.trim(),
      status: status.trim(),
      timestamp: Math.floor(date.getTime() / 1000),
      description: description.trim() || `${status} at ${location}`,
      organization: organization.trim()
    };

    setPendingTraceData(traceData);
    setShowConfirmDialog(true);
  };

  const handleConfirmSubmit = async () => {
    setShowConfirmDialog(false);
    setSubmitLoading(true);

    try {
      const tx = await contract.addTraceInfo(
        pendingTraceData.productId,
        pendingTraceData.location,
        pendingTraceData.status,
        pendingTraceData.timestamp
      );

      const receipt = await tx.wait();
      setMessage({ 
        type: "success", 
        text: `Trace information added to blockchain! Block: ${receipt.blockNumber}` 
      });

      if (pendingTraceData.status.toLowerCase().includes('market')) {
        setIsProductInMarket(true);
      }

      await fetchBlockchainTraceData();
      resetForm();

      setTimeout(() => {
        setMessage({ type: "", text: "" });
      }, 5000);

    } catch (error) {
      let errorMsg = "Failed to add trace information to blockchain";
      
      if (error.code === 'ACTION_REJECTED') {
        errorMsg = "Transaction rejected by user";
      } else if (error.code === 'INSUFFICIENT_FUNDS') {
        errorMsg = "Insufficient funds for gas fees";
      } else if (error.code === 'CALL_EXCEPTION') {
        errorMsg = `Contract call failed: ${error.reason || 'Unknown error'}`;
      } else if (error.reason || error.message) {
        errorMsg = error.reason || error.message;
      }
      
      setMessage({ type: "error", text: errorMsg });
    } finally {
      setSubmitLoading(false);
      setPendingTraceData(null);
    }
  };

  const resetForm = () => {
    setStatus("");
    setDate(new Date());
    setLocation("");
    setDescription("");
    setOrganization("");
    setFormErrors({});
  };

  const getNextSuggestedStage = () => {
    const completedStages = steps.map(step => step.label);
    return SUPPLY_CHAIN_STAGES.find(stage => !completedStages.includes(stage)) || "";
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
      {/* Market Status Warning */}
      {isProductInMarket && (
        <Alert severity="warning" sx={{ mb: 2, maxWidth: 600, mx: "auto" }}>
          Product journey complete! This product has reached the market. No further updates allowed.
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
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Product ID: {productId}
          </Typography>
        </Box>
      </Box>

      {/* Current Trace Steps */}
      {steps.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ mb: 2, textAlign: "center" }}>
            Supply Chain History ({steps.length}/5 Steps)
          </Typography>
          {steps.map((step, index) => (
            <Card key={index} sx={{ mb: 1, maxWidth: 600, mx: "auto" }}>
              <CardContent sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" color="primary">{step.label}</Typography>
                    <Typography variant="body2" color="text.secondary">{step.location}</Typography>
                    <Typography variant="body2">{step.description}</Typography>
                    <Typography variant="caption" color="text.secondary">{step.date}</Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        display: 'block',
                        backgroundColor: 'success.light',
                        color: 'success.contrastText',
                        px: 1,
                        py: 0.25,
                        borderRadius: 1,
                        mt: 0.5,
                        width: 'fit-content'
                      }}
                    >
                      Blockchain Verified
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Form for updating status */}
      {!isProductInMarket && contract && (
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
            label="Organization/Company (Optional)"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            fullWidth
            margin="normal"
            placeholder="e.g., WinEco Farms, VietFresh Logistics"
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
            disabled={submitLoading || !contract}
            sx={{ mt: 3, py: 1.5, marginBottom: 10 }}
          >
            {submitLoading ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1 }} />
                Adding to Blockchain...
              </>
            ) : (
              "Add to Blockchain"
            )}
          </Button>
        </Box>
      )}

      {/* Journey Complete Message */}
      {isProductInMarket && (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 3, textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Supply Chain Journey Complete!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Consumers can now view the complete traceability journey using product ID: <strong>{productId}</strong>
          </Typography>
          <Button
            variant="outlined"
            color="primary"
            component={Link}
            to={`/supply/${productId}`}
            sx={{ mb: 10 }}
          >
            View Complete Journey
          </Button>
        </Box>
      )}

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
              <Typography variant="body2"><strong>Date:</strong> {new Date(pendingTraceData.timestamp * 1000).toLocaleString()}</Typography>
              <Typography variant="body2"><strong>Product ID:</strong> {pendingTraceData.productId}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowConfirmDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleConfirmSubmit} 
            variant="contained" 
            disabled={submitLoading}
          >
            {submitLoading ? "Processing..." : "Confirm & Submit"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}