// frontend/src/components/Pages/Wallet/TransactionHistory.js
// Enhanced version using pure blockchain data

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
import { ethers } from 'ethers';

// Import icons
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SellIcon from '@mui/icons-material/Sell';
import ListAltIcon from '@mui/icons-material/ListAlt';
import DownloadIcon from '@mui/icons-material/Download';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

// Import blockchain service
import BlockchainTransactionService from "../../../services/BlockchainTransactionService";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all'); // all, purchase, sale, listing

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

        console.log("🔍 Fetching blockchain transactions for address:", address);

        // Fetch transactions from blockchain only
        const blockchainTransactions = await BlockchainTransactionService.getTransactionsForAddress(address);
        
        setTransactions(blockchainTransactions);
        console.log("✅ Loaded blockchain transactions:", blockchainTransactions);

        // Subscribe to real-time updates
        BlockchainTransactionService.subscribeToEvents(address, (newTransaction) => {
          console.log("🔔 New transaction detected:", newTransaction);
          setTransactions(prev => [newTransaction, ...prev]);
        });

      } catch (err) {
        console.error("❌ Failed to fetch transactions:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();

    // Cleanup listeners on unmount
    return () => {
      BlockchainTransactionService.removeAllListeners();
    };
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
    // For local development, copy the hash
    navigator.clipboard.writeText(txHash);
    alert(`Transaction hash copied: ${txHash}\n\nFor mainnet, this would open Etherscan.`);
  };

  const handleDownloadReceipt = async (transaction) => {
    try {
      // Get detailed transaction receipt from blockchain
      const receipt = await BlockchainTransactionService.getTransactionReceipt(transaction.txHash);
      
      const receiptText = `
BLOCKCHAIN TRANSACTION RECEIPT
==============================
Transaction Hash: ${transaction.txHash}
Block Number: ${transaction.blockNumber}
Type: ${transaction.type.toUpperCase()}
Product: ${transaction.productName}
Amount: ${transaction.balanceImpact.sign}${transaction.balanceImpact.amount.toFixed(6)} ETH
Status: ${transaction.status}
Date: ${transaction.date} ${transaction.time}
Gas Used: ${transaction.gasUsed}
Gas Price: ${transaction.gasPrice} gwei
From: ${transaction.fromAddress}
To: ${transaction.toAddress}
${transaction.productDetails ? `
Product Details:
- ID: ${transaction.productDetails.id}
- Price: ${transaction.productDetails.priceETH} ETH
- Seller: ${transaction.productDetails.seller}
- Sold: ${transaction.productDetails.isSold ? 'Yes' : 'No'}
` : ''}
Contract: ${transaction.type === 'listing' ? 'Product Listed' : 'Product Purchased'}
==============================
Generated from Blockchain Data
`;

      const blob = new Blob([receiptText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `blockchain_receipt_${transaction.txHash.slice(0, 10)}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating receipt:", error);
      alert("Error generating receipt. Transaction hash copied to clipboard.");
      navigator.clipboard.writeText(transaction.txHash);
    }
  };

  // Filter transactions based on type
  const filteredTransactions = transactions.filter(tx => {
    if (filterType === 'all') return true;
    return tx.type === filterType;
  });

  // Get icon for transaction type
  const getTransactionIcon = (type) => {
    switch (type) {
      case 'purchase':
        return <ShoppingCartIcon />;
      case 'sale':
        return <SellIcon />;
      case 'listing':
        return <ListAltIcon />;
      default:
        return <ShoppingCartIcon />;
    }
  };

  // Get color for transaction type
  const getTransactionColor = (type) => {
    switch (type) {
      case 'purchase':
        return '#f44336'; // Red
      case 'sale':
        return '#4caf50'; // Green
      case 'listing':
        return '#2196f3'; // Blue
      default:
        return '#757575'; // Gray
    }
  };

  if (loading) {
    return (
      <Card sx={{ borderRadius: 3, boxShadow: 3, minHeight: "60vh" }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" mt={4}>
            Loading blockchain transactions...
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
            Make sure your wallet is connected and the blockchain node is running.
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
            Blockchain Transaction History
          </Typography>
          <IconButton onClick={handleClick}>
            <MoreVertIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
            <MenuItem onClick={() => { setFilterType('all'); handleClose(); }}>All Transactions</MenuItem>
            <MenuItem onClick={() => { setFilterType('purchase'); handleClose(); }}>Purchases Only</MenuItem>
            <MenuItem onClick={() => { setFilterType('sale'); handleClose(); }}>Sales Only</MenuItem>
            <MenuItem onClick={() => { setFilterType('listing'); handleClose(); }}>Listings Only</MenuItem>
          </Menu>
          <Button 
            onClick={() => window.location.reload()} 
            variant="outlined" 
            size="small"
            sx={{ ml: 1 }}
          >
            Refresh
          </Button>
        </Box>

        {/* Filter Chips */}
        <Box display="flex" gap={1} mb={2} flexWrap="wrap">
          <Chip 
            label={`All (${transactions.length})`}
            color={filterType === 'all' ? 'primary' : 'default'}
            onClick={() => setFilterType('all')}
            size="small"
          />
          <Chip 
            label={`Purchases (${transactions.filter(tx => tx.type === 'purchase').length})`}
            color={filterType === 'purchase' ? 'primary' : 'default'}
            onClick={() => setFilterType('purchase')}
            size="small"
          />
          <Chip 
            label={`Sales (${transactions.filter(tx => tx.type === 'sale').length})`}
            color={filterType === 'sale' ? 'primary' : 'default'}
            onClick={() => setFilterType('sale')}
            size="small"
          />
          <Chip 
            label={`Listings (${transactions.filter(tx => tx.type === 'listing').length})`}
            color={filterType === 'listing' ? 'primary' : 'default'}
            onClick={() => setFilterType('listing')}
            size="small"
          />
        </Box>

        {/* Transactions */}
        {filteredTransactions.length === 0 ? (
          <Box textAlign="center" py={4}>
            <Typography variant="h6" color="text.secondary">
              No {filterType === 'all' ? '' : filterType} transactions found
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              {filterType === 'all' 
                ? "Complete your first transaction to see blockchain records here."
                : `No ${filterType} transactions found. Try a different filter.`
              }
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {filteredTransactions.slice(0, visibleCount).map((txn) => (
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
                  <Avatar sx={{ bgcolor: getTransactionColor(txn.type) }}>
                    {getTransactionIcon(txn.type)}
                  </Avatar>
                  <Box>
                    <Typography fontWeight={500}>
                      {txn.productName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {txn.date} at {txn.time}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Block: {txn.blockNumber} | Type: {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                    </Typography>
                    {txn.productDetails && (
                      <Typography variant="caption" color="text.secondary" display="block">
                        Product ID: {txn.productDetails.id} | Sold: {txn.productDetails.isSold ? 'Yes' : 'No'}
                      </Typography>
                    )}
                  </Box>
                </Box>

                <Box display="flex" alignItems="center" gap={1}>
                  <Box textAlign="right" mr={1}>
                    <Typography 
                      fontWeight={600} 
                      color={txn.balanceImpact.color}
                    >
                      {txn.balanceImpact.sign}{(txn.balanceImpact.amount || 0).toFixed(6)} ETH
                    </Typography>
                    <Chip
                      label={txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                      size="small"
                      color={
                        txn.type === 'sale' ? 'success' : 
                        txn.type === 'purchase' ? 'error' : 
                        'info'
                      }
                      variant="outlined"
                    />
                  </Box>

                  <IconButton
                    size="small"
                    onClick={() => handleDownloadReceipt(txn)}
                    title="Download Blockchain Receipt"
                  >
                    <DownloadIcon fontSize="small" />
                  </IconButton>

                  <IconButton
                    size="small"
                    onClick={() => handleViewOnEtherscan(txn.txHash)}
                    title="View Transaction Hash"
                  >
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Stack>
        )}

        {/* Load More Button */}
        {visibleCount < filteredTransactions.length && (
          <Box mt={2} textAlign="center">
            <Button
              onClick={handleLoadMore}
              variant="outlined"
              color="primary"
            >
              Load More ({filteredTransactions.length - visibleCount} remaining)
            </Button>
          </Box>
        )}

        {/* Blockchain Summary */}
        {filteredTransactions.length > 0 && (
          <Box mt={3} p={2} bgcolor="#e8f5e8" borderRadius={2}>
            <Typography variant="h6" gutterBottom>
              Blockchain Summary
            </Typography>
            <Typography variant="body2">
              Total Transactions: {transactions.length}
            </Typography>
            <Typography variant="body2">
              Sales Revenue: +{transactions
                .filter(tx => tx.type === 'sale')
                .reduce((sum, tx) => sum + (tx.balanceImpact?.amount || 0), 0)
                .toFixed(6)} ETH
            </Typography>
            <Typography variant="body2">
              Purchase Spending: -{transactions
                .filter(tx => tx.type === 'purchase')
                .reduce((sum, tx) => sum + (tx.balanceImpact?.amount || 0), 0)
                .toFixed(6)} ETH
            </Typography>
            <Typography variant="body2">
              Product Listings: {transactions.filter(tx => tx.type === 'listing').length}
            </Typography>
            <Typography variant="body2" fontWeight="bold" mt={1}>
              Net Balance Impact: {(
                  transactions.filter(tx => tx.type === 'sale').reduce((sum, tx) => sum + (tx.balanceImpact?.amount || 0), 0) -
                  transactions.filter(tx => tx.type === 'purchase').reduce((sum, tx) => sum + (tx.balanceImpact?.amount || 0), 0)
              ).toFixed(6)} ETH
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}