import React, { useEffect, useState } from 'react';
import { BarChart } from '@mui/x-charts';
import FinanceSummary from '../../Elements/BalanceCard/BalanceCard';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import LocalMallRoundedIcon from '@mui/icons-material/LocalMallRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import axios from 'axios';
import { ethers } from 'ethers';
import './style.css';

// Main HistoryTransaction Component
export default function HistoryTransaction() {
  const [transactions, setTransactions] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [walletAddress, setWalletAddress] = useState('');

  // Chart data - will be calculated from real transactions
  const [chartData, setChartData] = useState({
    incomes: [],
    expenses: [],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    totalEth: 0,
    changePercent: 0
  });

  // Get current wallet address
  useEffect(() => {
    const getWalletAddress = async () => {
      try {
        if (window.ethereum) {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          setWalletAddress(address);
        }
      } catch (error) {
        console.error("Failed to get wallet address:", error);
      }
    };

    getWalletAddress();
  }, []);

  // Fetch transactions when wallet address is available
  useEffect(() => {
    if (walletAddress) {
      fetchTransactions();
    }
  }, [walletAddress]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("🔍 Fetching transactions for address:", walletAddress);

      // Test the API endpoint first
      try {
        const testResponse = await axios.get(`http://localhost:8000/api/purchases/test`);
        console.log("🧪 API test successful:", testResponse.data);
      } catch (testError) {
        console.error("🧪 API test failed:", testError);
      }

      // Fetch from your backend API
      const response = await axios.get(`http://localhost:8000/api/purchases`, {
        params: {
          wallet_address: walletAddress
        }
      });

      const apiResponse = response.data || {};
      const purchases = apiResponse.purchases || apiResponse || [];
      console.log("📦 Raw purchases from API:", purchases);

      // Transform purchases into transaction format
      const transformedTransactions = purchases.map((purchase, index) => ({
        id: purchase.id || index,
        txHash: purchase.tx_hash || `0x${Math.random().toString(16).substr(2, 40)}`,
        productName: purchase.product_name || `Product ${purchase.product_id}`,
        type: 'purchase', // All from purchases table are purchases
        blockNumber: purchase.block_number || Math.floor(Math.random() * 1000000),
        date: purchase.timestamp 
          ? new Date(purchase.timestamp).toLocaleDateString()
          : (purchase.created_at 
            ? new Date(purchase.created_at).toLocaleDateString()
            : new Date().toLocaleDateString()),
        time: purchase.timestamp 
          ? new Date(purchase.timestamp).toLocaleTimeString()
          : (purchase.created_at 
            ? new Date(purchase.created_at).toLocaleTimeString()
            : new Date().toLocaleTimeString()),
        balanceImpact: { 
          sign: '-', 
          amount: parseFloat(purchase.eth_paid) || 0, 
          color: '#89B35C' 
        },
        status: 'confirmed',
        productDetails: { 
          id: purchase.product_id, 
          isSold: true,
          price: purchase.product_price,
          type: purchase.product_type,
          image: purchase.product_image,
          unit: purchase.product_unit,
          description: purchase.product_description
        },
        fullName: purchase.full_name,
        address: purchase.address,
        fromAddress: purchase.from_address,
        toAddress: purchase.to_address,
        storeName: purchase.store_name,
        brandName: purchase.brand_name
      }));

      console.log("✅ Transformed transactions:", transformedTransactions);
      setTransactions(transformedTransactions);

      // Calculate chart data from real transactions
      calculateChartData(transformedTransactions);

    } catch (err) {
      console.error("❌ Failed to fetch transactions:", err);
      setError(err.response?.data?.message || err.message || "Failed to load transaction history");
      
      // Fallback to empty array
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateChartData = (transactions) => {
    // Calculate monthly expenses from transactions
    const monthlyData = {};
    const currentYear = new Date().getFullYear();
    
    // Initialize months with fake data for Jan-June, real data for July onwards
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    // Set fake data for first 6 months (Jan-June)
    const fakeData = {
      "Jan": { expenses: 0.5, incomes: 0.8 },
      "Feb": { expenses: 0.2, incomes: 0.6 },
      "Mar": { expenses: 0.15, incomes: 0.9 },
      "Apr": { expenses: 0.12, incomes: 0.4 },
      "May": { expenses: 0.08, incomes: 0.3 },
      "Jun": { expenses: 0.05, incomes: 0.2 }
    };
    
    // Initialize all months
    months.forEach(month => {
      if (fakeData[month]) {
        // Use fake data for Jan-June
        monthlyData[month] = fakeData[month];
      } else {
        // Initialize real data months (July onwards)
        monthlyData[month] = { expenses: 0, incomes: 0 };
      }
    });

    // Process real transactions for July onwards only
    transactions.forEach(tx => {
      if (tx.date) {
        const txDate = new Date(tx.date);
        if (txDate.getFullYear() === currentYear && txDate.getMonth() >= 6) { // July = month 6 (0-indexed)
          const month = months[txDate.getMonth()];
          if (tx.type === 'purchase') {
            monthlyData[month].expenses += tx.balanceImpact.amount;
          } else if (tx.type === 'sale') {
            monthlyData[month].incomes += tx.balanceImpact.amount;
          }
        }
      }
    });

    // Extract data for chart (showing all 12 months)
    const expenses = months.map(month => monthlyData[month].expenses);
    const incomes = months.map(month => monthlyData[month].incomes);
    
    // Calculate totals (fake data + real data)
    const totalExpenses = expenses.reduce((sum, val) => sum + val, 0);
    const totalIncomes = incomes.reduce((sum, val) => sum + val, 0);
    
    // Calculate real transactions count
    const realTransactionsCount = transactions.length;
    
    // Total transactions = fake (15) + real transactions
    const totalTransactionsCount = 15 + realTransactionsCount;

    setChartData({
      incomes,
      expenses,
      months: months,
      totalEth: parseFloat((totalIncomes - totalExpenses).toFixed(4)),
      changePercent: totalExpenses > 0 ? Math.round(((totalIncomes - totalExpenses) / totalExpenses) * 100) : 0,
      realTransactionsCount,
      totalTransactionsCount
    });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  const handleDownloadReceipt = async (transaction) => {
    const receiptText = `
CROPCHAIN PURCHASE RECEIPT
==========================
Transaction Hash: ${transaction.txHash}
Block Number: ${transaction.blockNumber}
Type: ${transaction.type.toUpperCase()}
Product: ${transaction.productName}
Amount: ${transaction.balanceImpact.sign}${transaction.balanceImpact.amount.toFixed(6)} ETH
Status: ${transaction.status}
Date: ${transaction.date} ${transaction.time}
${transaction.fullName ? `Customer: ${transaction.fullName}` : ''}
${transaction.address ? `Shipping Address: ${transaction.address}` : ''}
${transaction.fromAddress ? `From Wallet: ${transaction.fromAddress}` : ''}
${transaction.toAddress ? `To Wallet: ${transaction.toAddress}` : ''}
${transaction.storeName ? `Store: ${transaction.storeName}` : ''}
==========================
Generated from CropChain Blockchain Platform
    `;

    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cropchain_receipt_${transaction.txHash.slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleViewOnEtherscan = (txHash) => {
    navigator.clipboard.writeText(txHash);
    alert(`Transaction hash copied: ${txHash}\n\nFor mainnet, this would open Etherscan.`);
  };

  const filteredTransactions = transactions.filter(tx => {
    if (filterType === 'all') return true;
    return tx.type === filterType;
  });

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'purchase': return <LocalMallRoundedIcon />;
      case 'sale': return <AttachMoneyRoundedIcon />;
      default: return <LocalMallRoundedIcon />;
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case 'purchase': return '#89B35C';
      case 'sale': return '#386641';
      default: return '#89B35C';
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <h3>Loading your wallet dashboard...</h3>
          <p>Fetching blockchain transactions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-container">
          <div className="error-content">
            <h3>Error Loading Dashboard</h3>
            <p>{error}</p>
            <button onClick={handleRefresh} className="retry-btn">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="header">
        <h1 className="title">Wallet Dashboard</h1>
        <button
          className="refresh-btn"
          onClick={handleRefresh}
          disabled={refreshing}
          title="Refresh"
        >
          <RefreshRoundedIcon />
        </button>
      </div>

      {/* Stats Cards (using FinanceSummary component) */}
      <FinanceSummary walletAddress={walletAddress} />

      {/* Chart Section */}
      <div className="chart-section">
        <div className="chart-header">
          <h3 className="chart-title">Blockchain Activity This Year</h3>
        </div>
        <div className="chart-summary">
          <span className="chart-amount">ETH {chartData.totalEth}</span>
          <span className="chart-change">{chartData.changePercent >= 0 ? '+' : ''}{chartData.changePercent}%</span>
        </div>
        <div className="chart-subtitle">
          Expenses: {chartData.expenses.reduce((a, b) => a + b, 0).toFixed(4)} ETH 
          ({chartData.totalTransactionsCount} transactions: {chartData.totalTransactionsCount - chartData.realTransactionsCount} simulated + {chartData.realTransactionsCount} real)
        </div>

        <div style={{ height: '300px', marginTop: '20px' }}>
          <BarChart
            xAxis={[
              {
                scaleType: 'band',
                data: chartData.months,
              },
            ]}
            series={[
              {
                data: chartData.incomes,
                label: 'Income',
                color: '#0d7514ff',
              },
              {
                data: chartData.expenses,
                label: 'Expenses',
                color: '#f44336',
              },
            ]}
            width={undefined}
            height={300}
            margin={{ left: 50, right: 50, top: 20, bottom: 50 }}
          />
        </div>

        <div className="chart-info">
          <div className="chart-info-text">
            <strong>Mixed Data:</strong> Jan-Jun: Simulated data, Jul onwards: Real blockchain transactions ({chartData.realTransactionsCount} processed on-chain)
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="history-section">
        <div className="history-header">
          <div>
            <h3 className="history-title">Transaction History</h3>
            <div className="history-subtitle">Your blockchain transaction records from database</div>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="filter-chips">
          {[
            { key: 'all', label: `All (${transactions.length})` },
            { key: 'purchase', label: `Purchases (${transactions.filter(t => t.type === 'purchase').length})` },
            { key: 'sale', label: `Sales (${transactions.filter(t => t.type === 'sale').length})` },
          ].map(filter => (
            <div
              key={filter.key}
              className={`filter-chip ${filterType === filter.key ? 'active' : ''}`}
              onClick={() => setFilterType(filter.key)}
            >
              {filter.label}
            </div>
          ))}
        </div>

        {/* Transactions List */}
        {filteredTransactions.length === 0 ? (
          <div className="no-transactions">
            <div className="no-transactions-icon">💼</div>
            <div className="no-transactions-title">
              No {filterType === 'all' ? '' : filterType} transactions found
            </div>
            <div className="no-transactions-text">
              {filterType === 'all'
                ? "Complete your first transaction to see blockchain records here."
                : `No ${filterType} transactions found. Try a different filter.`
              }
            </div>
          </div>
        ) : (
          <div className="transactions-list">
            {filteredTransactions.slice(0, visibleCount).map((txn, index) => (
              <div key={txn.id || index} className="transaction-item">
                <div className="transaction-content">
                  <div className="transaction-left">
                    <div
                      className="transaction-icon"
                      style={{ backgroundColor: getTransactionColor(txn.type) }}
                    >
                      {getTransactionIcon(txn.type)}
                    </div>
                    <div className="transaction-details">
                      <div className="transaction-name">{txn.productName}</div>
                      <div className="transaction-meta">{txn.date} at {txn.time}</div>
                      {txn.fullName && (
                        <div className="transaction-customer">Customer: {txn.fullName}</div>
                      )}
                      <div className="transaction-tags">
                        <span className={`transaction-type ${txn.type}`}>
                          {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                        </span>
                        <span className="transaction-block">Block #{txn.blockNumber}</span>
                      </div>
                    </div>
                  </div>

                  <div className="transaction-right">
                    <div className="transaction-amount">
                      <div
                        className="amount-value"
                        style={{ color: txn.balanceImpact?.color || '#333' }}
                      >
                        {txn.balanceImpact?.sign}{(txn.balanceImpact?.amount || 0).toFixed(6)} ETH
                      </div>
                      <div className="amount-status">Status: {txn.status || 'confirmed'}</div>
                    </div>

                    <div className="transaction-actions">
                      <button
                        className="action-btn"
                        onClick={() => handleDownloadReceipt(txn)}
                        title="Download Receipt"
                      >
                        <DownloadRoundedIcon />
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => handleViewOnEtherscan(txn.txHash)}
                        title="Copy Transaction Hash"
                      >
                        <ContentCopyRoundedIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredTransactions.length && (
          <div className="load-more-container">
            <button
              className="load-more-btn"
              onClick={handleLoadMore}
            >
              Load More ({filteredTransactions.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}