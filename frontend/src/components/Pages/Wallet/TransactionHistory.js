/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: TransactonHistory.js
 * - Description: History tab in wallet page
 */
import React from 'react';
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
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import DownloadIcon from '@mui/icons-material/Download';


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

export default function TransactionHistory() {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h2" fontWeight={600} fontFamily={'Gabarito'} >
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

              {/* Right section: amount + download button */}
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
        <Button>View More</Button>
      </CardContent>
    </Card>
  );
}
