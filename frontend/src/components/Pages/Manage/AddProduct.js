import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BackButton from "../../Elements/BackButton/BackButton";

export default function AddProduct() {
  const Navigate = useNavigate();
  const [supplierProducts, setSupplierProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Load products from suppliers that have completed trace
  useEffect(() => {
    loadSupplierProducts();
  }, []);

  const loadSupplierProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log("Loading products that completed all 5 supply chain steps...");
      
      // Get all products from your database
      const baseUrl = 'http://localhost:8000/api';
      const allProductsResponse = await axios.get(`${baseUrl}/products`);
      const allProducts = allProductsResponse.data;
      
      console.log(`Found ${allProducts.length} total products`);
      
      const completedProducts = [];
      
      // Check each product for completed trace steps
      for (const product of allProducts) {
        try {
          console.log(`Checking trace completion for product ${product.id} (${product.name})`);
          
          // Get trace data for this product
          const traceResponse = await axios.get(`http://localhost:8000/api/trace/${product.id}`);
          const traceData = traceResponse.data;
          
          const traceSteps = traceData.trace_steps || [];
          const totalSteps = traceSteps.length;
          
          console.log(`Product ${product.id} has ${totalSteps} trace steps`);
          
          // Check if product has completed all 5 supply chain stages
          // Based on your DB: Primary Producer, Processing, Transportation, Distribution, Market
          const requiredStages = [
            'primary producer', 
            'processing', 
            'transportation', 
            'distribution', 
            'market'
          ];
          
          const completedStages = new Set();
          traceSteps.forEach(step => {
            completedStages.add(step.stage.toLowerCase());
          });
          
          const hasAllStages = requiredStages.every(stage => 
            completedStages.has(stage)
          );
          
          console.log(`Product ${product.id} completed stages:`, Array.from(completedStages));
          console.log(`Has all 5 required stages:`, hasAllStages);
          
          // Alternative check: if product has 5 or more steps AND includes Market stage
          const hasMarketStage = traceSteps.some(step => 
            step.stage.toLowerCase() === 'market' || step.is_market_milestone
          );
          
          const isCompleted = (totalSteps >= 5 && hasMarketStage) || hasAllStages;
          
          if (isCompleted) {
            console.log(`✅ Product ${product.id} completed all supply chain steps!`);
            
            const productWithTraceStatus = {
              id: product.id,
              name: product.name,
              description: product.description || `Premium ${product.name} with completed 5-step supply chain trace`,
              price: product.price,
              image: product.img || "/placeholder-image.jpg",
              displayOnMarket: product.stock > 0,
              traceCompleted: true,
              traceSteps: totalSteps,
              completedStages: Array.from(completedStages),
              blockchainVerified: traceData.blockchain_verified || 0,
              supplier: "WinEco", // You can get this from brand relationship
              stock: product.stock
            };
            
            completedProducts.push(productWithTraceStatus);
          } else {
            console.log(`❌ Product ${product.id} incomplete: ${totalSteps} steps, missing stages:`, 
              requiredStages.filter(stage => !completedStages.has(stage))
            );
          }
          
        } catch (traceError) {
          console.log(`No trace data for product ${product.id}:`, traceError.response?.status);
          // Skip products without trace data
        }
      }
      
      console.log(`Found ${completedProducts.length} products with completed supply chain traces`);
      setSupplierProducts(completedProducts);
      
      if (completedProducts.length === 0) {
        setError("No products have completed the full 5-step supply chain process yet.");
      }
      
    } catch (err) {
      console.error('Failed to load supplier products:', err);
      setError(`Failed to load supplier products: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleMarketDisplay = async (productId, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      
      console.log(`Updating product ${productId} market status to ${newStatus}`);
      
      // Update product display status using the correct API URL with /api prefix
      await axios.patch(`http://localhost:8000/api/products/${productId}`, {
        displayOnMarket: newStatus,
        availability: newStatus ? "In Stock" : "Hidden",
        market_ready: newStatus
      });

      // Update local state
      setSupplierProducts(prev => 
        prev.map(product => 
          product.id === productId 
            ? { ...product, displayOnMarket: newStatus, stock: newStatus ? Math.max(product.stock, 1) : 0 }
            : product
        )
      );

      setSuccessMessage(
        newStatus 
          ? "Product added to market successfully!" 
          : "Product removed from market successfully!"
      );

    } catch (err) {
      console.error('Failed to update product status:', err);
      setError(`Failed to update product status: ${err.response?.data?.detail || err.message}`);
    }
  };

  if (loading) {
    return (
      <Box sx={{ padding: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography variant="h5">Loading supplier products...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography variant="h5" color="error">{error}</Typography>
        <Button onClick={loadSupplierProducts} sx={{ ml: 2 }}>
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 2 }}>
      {/* Header */}
      <BackButton />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontSize: 40 }}>
          Add Products from Suppliers
        </Typography>
      </Box>

      {/* Description */}
      <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
        Products below have completed the trace process and are ready to be displayed on your market.
        Toggle the switch to add or remove them from your market display.
      </Typography>

      {/* Products Grid */}
      {supplierProducts.length === 0 ? (
        <Box sx={{ display: "flex", justifyContent: "center", m: 4 }}>
          <Typography variant="h5" color="text.secondary">
            No products available from suppliers at this time.
          </Typography>
        </Box>
      ) : (
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: 3,
          mt: 2
        }}>
          {supplierProducts.map((product) => (
            <Card key={product.id} sx={{ height: 'fit-content' }}>
              <CardMedia
                component="img"
                height="200"
                image={product.image || "/placeholder-image.jpg"}
                alt={product.name}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent>
                <Typography variant="h6" component="div" gutterBottom>
                  {product.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Product ID: {product.id}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {product.description || "No description available"}
                </Typography>
                
                <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
                  ${product.price}
                </Typography>
                
                <Typography variant="caption" color="success.main" sx={{ display: 'block', mb: 2 }}>
                  ✓ Trace completed by supplier
                </Typography>

                {/* Market Display Toggle */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={product.displayOnMarket || false}
                        onChange={() => handleToggleMarketDisplay(product.id, product.displayOnMarket)}
                        color="primary"
                      />
                    }
                    label={product.displayOnMarket ? "Displayed on Market" : "Hidden from Market"}
                  />
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Success/Error Snackbar */}
      <Snackbar
        open={!!successMessage}
        autoHideDuration={4000}
        onClose={() => setSuccessMessage("")}
      >
        <Alert severity="success" onClose={() => setSuccessMessage("")}>
          {successMessage}
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!error}
        autoHideDuration={4000}
        onClose={() => setError(null)}
      >
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}