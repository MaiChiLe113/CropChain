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
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useParams } from "react-router-dom";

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

const StatusCard = styled(Card)(({ theme }) => ({
  marginTop: theme.spacing(2),
  border: `1px solid ${theme.palette.primary.main}`,
}));

export default function UpdateStatus() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));
  const { id } = useParams();
  const navigate = useNavigate();
  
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
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch product data from your existing API
      const apiData = await axios.get(`http://localhost:8000/api/products/${id}`);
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
      const response = await axios.get(`http://localhost:8000/api/trace/${id}`);
      const traceSteps = response.data.map(step => ({
        label: step.status,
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
        product_id: parseInt(id),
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
          await handleProductToMarket();
        }
        
        // Refresh trace steps
        await fetchTraceSteps();
        
        // Reset form
        resetForm();
        
        // Clear success message after 5 seconds
        setTimeout(() => setSuccessMessage(""), 5000);
      }
      
    } catch (error) {
      console.error("Error updating trace info:", error);
      
      let errorMsg = "Failed to update trace information";
      if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.message) {
        errorMsg = error.message;
      }
      
      setErrorMessage(errorMsg);
    } finally {
      setSubmitLoading(false);
    }
  };

  // Handle product reaching market milestone
  const handleProductToMarket = async () => {
    try {
      // Prepare product data for products table
      const productData = {
        id: parseInt(id),
        name: item.name,
        type: item.type,
        description: item.description || `${item.name} - Fresh ${item.type}`,
        price: calculateDynamicPrice(), // You can implement dynamic pricing
        origin: getProductOrigin(),
        certifications: extractCertifications(),
        availability: "In Stock",
        quality_score: calculateQualityScore(),
        supply_chain_verified: true,
        market_entry_date: new Date().toISOString(),
        trace_id: id // Link to traceability data
      };

      // Upload to products table
      const response = await axios.post('http://localhost:8000/api/products/market', productData);
      
      if (response.status === 201 || response.status === 200) {
        setSuccessMessage(prev => 
          prev + " Product has been successfully uploaded to market!"
        );
        setIsProductInMarket(true);
      }
      
    } catch (error) {
      console.error("Error uploading product to market:", error);
      setErrorMessage(prev => 
        prev + " Warning: Failed to upload product to market."
      );
    }
  };

  // Helper functions for market upload
  const calculateDynamicPrice = () => {
    // Simple pricing based on supply chain length and quality
    const basePrice = 10; // Base price in your currency
    const qualityMultiplier = steps.length > 3 ? 1.2 : 1.0; // More steps = higher quality
    return (basePrice * qualityMultiplier).toFixed(2);
  };

  const getProductOrigin = () => {
    // Get the first location from trace steps (origin)
    if (steps.length > 0) {
      return steps[0].location;
    }
    return "Unknown Origin";
  };

  const extractCertifications = () => {
    // Extract certifications from trace descriptions
    const certifications = [];
    steps.forEach(step => {
      if (step.description?.toLowerCase().includes('organic')) {
        certifications.push('Organic');
      }
      if (step.description?.toLowerCase().includes('sustainable')) {
        certifications.push('Sustainable');
      }
    });
    return certifications.join(', ') || 'Standard';
  };

  const calculateQualityScore = () => {
    // Simple quality score based on supply chain completeness
    const maxSteps = SUPPLY_CHAIN_STAGES.length;
    const currentSteps = steps.length + 1; // +1 for current submission
    return Math.min((currentSteps / maxSteps) * 100, 100);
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
    return ""; // All stages completed
  };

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
          🎉 This product has reached the market and is available for consumers!
        </Alert>
      )}

      {/* Product Information */}
      <Box
        sx={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mb: 4,
        }}
      >
        <Box
          maxWidth={250}
          maxHeight={250}
          p={1}
          borderRadius={5}
          border="1px solid #89B35C"
        >
          <Img src={item.img} alt={item.name} />
        </Box>
        <Box textAlign="center">
          <Typography variant="h5" fontSize={30}>
            {item.name}
          </Typography>
          <Typography variant="h6" fontSize={20}>
            {item.type}
          </Typography>
          {isProductInMarket && (
            <Chip label="Available in Market" color="success" sx={{ mt: 1 }} />
          )}
        </Box>
      </Box>

      {/* Current Trace Steps */}
      {steps.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Supply Chain History:
          </Typography>
          {steps.map((step, index) => (
            <Card key={index} sx={{ mb: 1 }}>
              <CardContent sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" color="primary">
                      {step.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      📍 {step.location} • 🏢 {step.organization}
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
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Supply Chain Progress:
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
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
            🏪 Selecting "Market" will automatically upload this product to the products table and make it available for consumers.
          </Alert>
        )}

        {/* Submit Button */}
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          disabled={submitLoading}
          sx={{ mt: 3, py: 1.5 }}
        >
          {submitLoading ? (
            <>
              <CircularProgress size={20} sx={{ mr: 1 }} />
              {status === "Market" ? "Uploading to Market..." : "Updating Status..."}
            </>
          ) : (
            <>
              {status === "Market" ? "🏪 Upload to Market" : "📝 Update Status"}
            </>
          )}
        </Button>
      </Box>
    </>
  );
}