import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
  useTheme,
  useMediaQuery,
  styled,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import BackButton from "../../Elements/BackButton/BackButton";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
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
  "Market" // Final stage that triggers product upload
];

export default function UpdateStatus() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Get product ID from URL params or search params
  const productId = id || searchParams.get('id') || searchParams.get('product_id');

  // Basic state
  const [item, setItem] = useState(null);
  const [date, setDate] = useState(new Date());
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [organization, setOrganization] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState([]);

  // Enhanced state management
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isProductInMarket, setIsProductInMarket] = useState(false);

  // Fetch data on component mount
  useEffect(() => {
    if (productId) {
      fetchData();
    } else {
      setErrorMessage("No product ID provided");
    }
  }, [productId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch product data from your existing API
      const apiData = await axios.get(`http://localhost:8000/api/products/${productId}`);
      setItem(apiData.data);

      // Fetch existing trace steps from your database
      await fetchTraceSteps();
    } catch (error) {
      console.error("Error fetching product: ", error);
      setErrorMessage("Failed to fetch product data");
    } finally {
      setLoading(false);
    }
  };

  // Fetch trace steps from your traceability_events table
  const fetchTraceSteps = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/trace/${productId}`);
      const traceSteps = response.data.map(step => ({
        label: step.stage,
        location: step.location,
        organization: step.organization,
        description: step.description,
        date: new Date(step.timestamp).toLocaleString(),
        timestamp: new Date(step.timestamp).getTime()
      }));

      // Sort by timestamp
      traceSteps.sort((a, b) => a.timestamp - b.timestamp);
      setSteps(traceSteps);

      // Check if product has reached market
      const hasMarketStage = traceSteps.some(step =>
        step.label.toLowerCase().includes('market') ||
        step.label.toLowerCase().includes('retail')
      );
      setIsProductInMarket(hasMarketStage);

    } catch (error) {
      console.error("Error fetching trace steps:", error);
      // If no trace steps exist yet, that's okay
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

    if (!organization.trim()) {
      errors.organization = "Organization is required";
    }

    if (!date) {
      errors.date = "Date is required";
    } else if (date > new Date()) {
      errors.date = "Date cannot be in the future";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async () => {
    // Reset messages
    setSuccessMessage("");
    setErrorMessage("");

    // Validate form
    if (!validateForm()) {
      return;
    }

    setSubmitLoading(true);

    try {
      const traceData = {
        product_id: parseInt(productId),
        stage: status,
        location: location.trim(),
        timestamp: date.toISOString(),
        description: description.trim() || `${status} at ${location}`,
        organization: organization.trim(),
        status: status.trim()
      };

      // Add trace step to database
      const response = await axios.post('http://localhost:8000/api/trace', traceData);

      if (response.status === 201 || response.status === 200) {
        setSuccessMessage("Trace information updated successfully!");

        // Check if this is the final "Market" stage
        const isMarketStage = status.toLowerCase().includes('market') ||
          status.toLowerCase().includes('retail') ||
          status === 'Market';

        if (isMarketStage && !isProductInMarket) {
          setSuccessMessage(prev => prev + " Product has been uploaded to market!");
          setIsProductInMarket(true);
        }

        // Refresh trace steps
        await fetchTraceSteps();

        // Reset form
        resetForm();

        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(""), 3000);
      }

    } catch (error) {
      console.error("Error updating trace info:", error);

      let errorMsg = "Failed to update trace information";
      if (error.response?.data?.detail) {
        errorMsg = error.response.data.detail;
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.message) {
        errorMsg = error.message;
      }

      setErrorMessage(errorMsg);
    } finally {
      setSubmitLoading(false);
    }
  };

  const resetForm = () => {
    setStatus("");
    setDate(new Date());
    setLocation("");
    setOrganization("");
    setDescription("");
    setFormErrors({});
  };

  // Get next suggested stage
  const getNextSuggestedStage = () => {
    const completedStages = steps.map(step => step.label);
    for (const stage of SUPPLY_CHAIN_STAGES) {
      if (!completedStages.includes(stage)) {
        return stage;
      }
    }
    return ""; 
  };

  if (!productId) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <Typography fontSize={40} color="textSecondary">
          No product ID provided. Please access this page with a valid product ID.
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

      {/* Market Status */}
      {isProductInMarket && (
        <Alert severity="info" sx={{ mb: 2 }}>
          This product has reached the market and is available for consumers!
        </Alert>
      )}

      {/* Product Information - Simple Layout like SupplyChainFlow */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          margin: 2,
          alignItems: "center",
        }}
      >
        {/* Big Central Image */}
        <Box
          maxWidth={250}
          maxHeight={250}
          p={1}
          borderRadius={5}
          border="1px solid #89B35C"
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
          {isProductInMarket && (
            <Chip label="Available in Market" color="success" sx={{ mt: 1 }} />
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
                    <Typography variant="h6" color="primary">
                      {step.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                       {step.location} •  {step.organization}
                    </Typography>
                    <Typography variant="body2">
                      {step.description}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {step.date}
                    </Typography>
                  </Box>
                  <Chip
                    label={`Step ${index + 1}`}
                    size="small"
                    color="primary"
                    variant="outlined"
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
          {SUPPLY_CHAIN_STAGES.map((stage, index) => {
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
        {/* Status/Stage Selection */}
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
          <MenuItem value="Custom">Custom Status</MenuItem>
        </TextField>

        {/* Custom status input */}
        {status === "Custom" && (
          <TextField
            label="Custom Status"
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
            margin="normal"
            placeholder="Enter custom status"
          />
        )}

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
          label="Organization/Company"
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          fullWidth
          margin="normal"
          error={!!formErrors.organization}
          helperText={formErrors.organization}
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

        {/* Market Upload Info */}
        {status === "Market" && !isProductInMarket && (
          <Alert severity="info" sx={{ mt: 2 }}>
             Selecting "Market" will automatically upload this product to the products table and make it available for consumers.
          </Alert>
        )}

        {/* Submit Button */}
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          disabled={submitLoading}
          sx={{ mt: 3, py: 1.5, marginBottom: 10 }}
        >
          {submitLoading ? (
            <>
              <CircularProgress size={20} sx={{ mr: 4 }} />
              {status === "Market" ? "Uploading to Market..." : "Updating Status..."}
            </>
          ) : (
            <>
              {status === "Market" ? " Upload to Market" : " Update Status"}
            </>
          )}
        </Button>
      </Box>
    </>
  );
}