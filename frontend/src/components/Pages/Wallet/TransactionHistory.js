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
} from '@mui/material';
import axios from 'axios';
import { ethers } from 'ethers';

// Import icons used in the component
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import DownloadIcon from '@mui/icons-material/Download';

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [visibleCount, setVisibleCount] = useState(5); // Show 5 by default

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        const res = await axios.get(`http://localhost:8000/api/purchases?address=${address}`);
        setTransactions(res.data);
      } catch (err) {
        console.error("Failed to fetch transactions:", err);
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

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, minHeight: "60vh" }}>
      <CardContent>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h2" fontWeight={600} fontFamily={'Gabarito'}>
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
            >
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: txn.type === 'credit' ? 'green' : 'red' }}>
                  {txn.type === 'credit' ? <ArrowDownwardIcon /> : <ArrowUpwardIcon />}
                </Avatar>
                <Box>
                  <Typography fontWeight={500}>{txn.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {txn.date}
                  </Typography>
                </Box>
              </Box>

              <Box display="flex" alignItems="center" gap={1}>
                <Typography fontWeight={600} color={txn.type === 'credit' ? 'green' : 'red'}>
                  {txn.type === 'credit' ? '+' : '-'}ETH {txn.amount.toFixed(2)}
                </Typography>
                <IconButton size="small" aria-label="Download transaction">
                  <DownloadIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Stack>

        {/* Load More Button */}
        {visibleCount < transactions.length && (
          <Box mt={2} textAlign="center">
            <Button onClick={handleLoadMore}>Load More</Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
