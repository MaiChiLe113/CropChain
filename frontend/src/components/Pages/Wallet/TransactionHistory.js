/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: TransactonHistory.js
 * - Description: History tab in wallet page
 */

// Import React and MUI 
import React from 'react';
import {Card,CardContent,Typography,IconButton,Menu, MenuItem, Box,Avatar,Stack,Button} from '@mui/material';

// Import icons used in the component
import MoreVertIcon from '@mui/icons-material/MoreVert';         
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'; 
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';     
import DownloadIcon from '@mui/icons-material/Download';           

// Hardcoded list of transaction data for demonstration
const transactions = [
  {
    id: 1,
    name: 'WinEco',
    date: '2025-06-01',
    type: 'debit',    
    amount: 4.99,
  },
  {
    id: 2,
    name: 'WinEco Discount',
    date: '2025-06-02',
    type: 'credit',   
    amount: 1.5,
  },
  {
    id: 3,
    name: 'Bác Tôm',
    date: '2025-06-03',
    type: 'debit',
    amount: 6.5,
  },
  {
    id: 4,
    name: 'Bác Tôm',
    date: '2025-06-03',
    type: 'debit',
    amount: 4.5,
  },
];

// Main component for displaying transaction history
export default function TransactionHistory() {
  // State for managing the anchor element of the filter menu
  const [anchorEl, setAnchorEl] = React.useState(null);

  // Handler to open the filter menu
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  // Handler to close the filter menu
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    // Card container for the transaction history section
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        {/* Header: Title and filter menu */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h2" fontWeight={600} fontFamily={'Gabarito'} >
            Transaction History
          </Typography>
          {/* Menu button for filtering transactions */}
          <IconButton onClick={handleClick}>
            <MoreVertIcon />
          </IconButton>
          {/* Dropdown menu for selecting time range */}
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
            <MenuItem onClick={handleClose}>Last 7 days</MenuItem>
            <MenuItem onClick={handleClose}>Last 30 days</MenuItem>
            <MenuItem onClick={handleClose}>All time</MenuItem>
          </Menu>
        </Box>

        {/* List of transactions */}
        <Stack spacing={2}>
          {transactions.map((txn) => (
            <Box
              key={txn.id}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              p={2}
              borderRadius={2}
              bgcolor="#f9f9f9"
            >
              {/* Left section: avatar and transaction info */}
              <Box display="flex" alignItems="center" gap={2}>
                {/* Avatar color and icon depend on transaction type */}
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

              {/* Right section: amount and download button */}
              <Box display="flex" alignItems="center" gap={1}>
                <Typography fontWeight={600} color={txn.type === 'credit' ? 'green' : 'red'}>
                  {txn.type === 'credit' ? '+' : '-'}ETH {txn.amount.toFixed(2)}
                </Typography>
                {/* Download button for transaction details */}
                <IconButton size="small" aria-label="Download transaction">
                  <DownloadIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Stack>
        {/* Button to view more transactions (pagination/load more) */}
        <Button>View More</Button>
      </CardContent>
    </Card>
  );
}