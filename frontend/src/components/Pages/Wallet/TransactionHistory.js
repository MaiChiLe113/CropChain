// Import React and MUI
import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Avatar,
  Stack,
  Button,
  Chip,
} from '@mui/material';
import axios from 'axios';
import { ethers } from 'ethers';

// Import icons used in the component
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DownloadIcon from '@mui/icons-material/Download';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        
        // Get current wallet address
        if (!window.ethereum) {
          throw new Error("MetaMask not found");
        }
        
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        
        console.log("🔍 Fetching transactions for address:", address);
        
        // Fetch purchases from your backend
        const res = await axios.get(`http://localhost:8000/api/purchases?address=${address}`);
        
        console.log("📦 Raw transaction data:", res.data);
        
        // Transform the data to match the UI expectations
        const transformedTransactions = res.data.map(purchase => ({
          id: purchase.id,
          name: `Product #${purchase.product_id}`, // Since we don't have product names in purchases table
          date: new Date(purchase.timestamp).toLocaleDateString(),
          time: new Date(purchase.timestamp).toLocaleTimeString(),
          type: 'purchase', // All transactions from purchases table are purchases
          amount: parseFloat(purchase.eth_paid),
          txHash: purchase.tx_hash,
          fullName: purchase.full_name,
          phone: purchase.phone,
          address: purchase.address,
          fromAddress: purchase.from_address,
          toAddress: purchase.to_address,
          storeName: purchase.store_name,
          timestamp: purchase.timestamp
        }));
        
        setTransactions(transformedTransactions);
        console.log("✅ Transformed transactions:", transformedTransactions);
        
      } catch (err) {
        console.error("❌ Failed to fetch transactions:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTransactions();
  }, []);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  const handleViewOnEtherscan = (txHash) => {
    // For local development, just copy the hash
    navigator.clipboard.writeText(txHash);
    alert(`Transaction hash copied: ${txHash}`);
    
    // For mainnet/testnet, you would use:
    // window.open(`https://etherscan.io/tx/${txHash}`, '_blank');
  };

  const handleDownloadReceipt = (transaction) => {
    // Simple receipt download - you can enhance this
    const receipt = `
TRANSACTION RECEIPT
==================
Product: ${transaction.name}
Amount: ${transaction.amount} ETH
Date: ${transaction.date} ${transaction.time}
Transaction Hash: ${transaction.txHash}
Customer: ${transaction.fullName}
Phone: ${transaction.phone}
Address: ${transaction.address}
From: ${transaction.fromAddress}
To: ${transaction.toAddress}
Store: ${transaction.storeName || 'CropChain Store'}
==================
    `;
    
    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt_${transaction.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <Card sx={{ borderRadius: 3, boxShadow: 3, minHeight: "60vh" }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" mt={4}>
            Loading transactions...
          </Typography>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card sx={{ borderRadius: 3, boxShadow: 3, minHeight: "60vh" }}>
        <CardContent>
          <Typography variant="h5" color="error" textAlign="center" mt={4}>
            Error: {error}
          </Typography>
          <Typography variant="body1" textAlign="center" mt={2}>
            Make sure your wallet is connected and the backend is running.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, minHeight: "60vh" }}>
      <CardContent>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h4" fontWeight={600} fontFamily={'Gabarito'}>
            Transaction History
          </Typography>
          <IconButton onClick={handleClick}>
            <MoreVertIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
            <MenuItem onClick={handleClose}>Last 7 days</MenuItem>
            <MenuItem onClick={handleClose}>Last 30 days</MenuItem>
            <MenuItem onClick={handleClose}>All time</MenuItem>
          </Menu>
        </Box>

        {/* Transactions */}
        {transactions.length === 0 ? (
          <Box textAlign="center" py={4}>
            <Typography variant="h6" color="text.secondary">
              No transactions found
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              Complete your first purchase to see transactions here.
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {transactions.slice(0, visibleCount).map((txn) => (
              <Box
                key={txn.id}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                p={2}
                borderRadius={2}
                bgcolor="#f9f9f9"
                sx={{
                  '&:hover': {
                    bgcolor: '#f0f0f0',
                    cursor: 'pointer'
                  }
                }}
              >
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar sx={{ bgcolor: '#4caf50' }}>
                    <ShoppingCartIcon />
                  </Avatar>
                  <Box>
                    <Typography fontWeight={500}>
                      {txn.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {txn.date} at {txn.time}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Customer: {txn.fullName}
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" alignItems="center" gap={1}>
                  <Box textAlign="right" mr={1}>
                    <Typography fontWeight={600} color="#4caf50">
                      -{txn.amount.toFixed(6)} ETH
                    </Typography>
                    <Chip 
                      label="Purchase" 
                      size="small" 
                      color="success" 
                      variant="outlined"
                    />
                  </Box>
                  
                  <IconButton 
                    size="small" 
                    onClick={() => handleDownloadReceipt(txn)}
                    title="Download Receipt"
                  >
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                  
                  <IconButton 
                    size="small" 
                    onClick={() => handleViewOnEtherscan(txn.txHash)}
                    title="View Transaction"
                  >
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Stack>
        )}

        {/* Load More Button */}
        {visibleCount < transactions.length && (
          <Box mt={2} textAlign="center">
            <Button 
              onClick={handleLoadMore}
              variant="outlined"
              color="primary"
            >
              Load More ({transactions.length - visibleCount} remaining)
            </Button>
          </Box>
        )}

        {/* Summary */}
        {transactions.length > 0 && (
          <Box mt={3} p={2} bgcolor="#e8f5e8" borderRadius={2}>
            <Typography variant="h6" gutterBottom>
              Summary
            </Typography>
            <Typography variant="body2">
              Total Transactions: {transactions.length}
            </Typography>
            <Typography variant="body2">
              Total Spent: {transactions.reduce((sum, txn) => sum + txn.amount, 0).toFixed(6)} ETH
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}