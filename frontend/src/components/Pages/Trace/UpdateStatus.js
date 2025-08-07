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
  const [organization, setOrganization] = useState("");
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

  useEffect(() => {
    if (productId) {
      fetchData();
    } else {
      setErrorMessage("No product ID provided");
    }
  }, [productId]);

  // Fetch data from database
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch product data
      const apiData = await axios.get(`http://localhost:8000/api/products/${productId}`);
      setItem(apiData.data);

      // Fetch trace steps from database
      const traceResponse = await axios.get(`http://localhost:8000/api/trace/${productId}`);
      const traceSteps = traceResponse.data.trace_steps || [];
      
      const formattedSteps = traceSteps.map((step, index) => ({
        label: step.stage,
        location: step.location,
        status: step.stage,
        description: step.description,
        date: new Date(step.timestamp).toLocaleString(),
        timestamp: new Date(step.timestamp).getTime(),
        stepNumber: index + 1,
        blockchainHash: step.blockchain_hash,
        isBlockchainSynced: step.is_blockchain_synced,
        organization: step.organization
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
  }, [productId]);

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

    const traceData = {
      productId: parseInt(productId),
      location: location.trim(),
      status: status.trim(),
      timestamp: date.toISOString(), // Convert to ISO string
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
      // Use the new database endpoint (not blockchain sync endpoint)
      const response = await axios.post('http://localhost:8000/api/trace/add', {
        product_id: pendingTraceData.productId,
        stage: pendingTraceData.status,
        location: pendingTraceData.location,
        timestamp: pendingTraceData.timestamp,
        description: pendingTraceData.description,
        organization: pendingTraceData.organization,
        status: pendingTraceData.status
      });

      if (response.data.success) {
        setSuccessMessage(`Trace information added successfully!`);
        
        // Check if market stage
        if (response.data.is_market_stage && response.data.market_upload) {
          setSuccessMessage(prev => prev + " Product uploaded to market!");
          setIsProductInMarket(true);
        }

        // Refresh data
        await fetchData();
        resetForm();

        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage("");
        }, 5000);
      }
    } catch (error) {
      console.error("Error in trace submission:", error);
      const errorMsg = error.response?.data?.detail || error.message || "Failed to add trace information";
      setErrorMessage(errorMsg);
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

      {/* Market Status - Block further updates */}
      {isProductInMarket && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          🎉 Product done journey! This product has completed its supply chain and reached the market. No further updates are allowed. 
          <br />
          Consumers can now trace the complete journey.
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
            Supply Chain History ({steps.length}/5 Steps):
          </Typography>
          {steps.map((step, index) => (
            <Card key={index} sx={{ mb: 1, maxWidth: 600, mx: "auto" }}>
              <CardContent sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" color="primary">{step.label}</Typography>
                    <Typography variant="body2" color="text.secondary">📍 {step.location}</Typography>
                    {step.organization && (
                      <Typography variant="body2" color="text.secondary">🏢 {step.organization}</Typography>
                    )}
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
            disabled={submitLoading}
            sx={{ mt: 3, py: 1.5, marginBottom: 10 }}
          >
            {submitLoading ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1 }} />
                Adding to Database...
              </>
            ) : (
              " Add Supply Chain Step"
            )}
          </Button>
        </Box>
      )}

      {/* Journey Complete Message */}
      {isProductInMarket && (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 3, textAlign: "center" }}>
          <Alert severity="success" sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>
               Supply Chain Journey Complete!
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
        <DialogTitle>Confirm Trace Addition</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Add this trace information:
          </Typography>
          
          {pendingTraceData && (
            <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
              <Typography variant="body2"><strong>Status:</strong> {pendingTraceData.status}</Typography>
              <Typography variant="body2"><strong>Location:</strong> {pendingTraceData.location}</Typography>
              <Typography variant="body2"><strong>Date:</strong> {new Date(pendingTraceData.timestamp).toLocaleString()}</Typography>
              {pendingTraceData.organization && (
                <Typography variant="body2"><strong>Organization:</strong> {pendingTraceData.organization}</Typography>
              )}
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
            Confirm & Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}