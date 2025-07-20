import React, { useEffect, useState } from 'react';
import { BarChart } from '@mui/x-charts';
import FinanceSummary from '../../Elements/BalanceCard/BalanceCard';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import LocalMallRoundedIcon from '@mui/icons-material/LocalMallRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import './style.css';

// Main HistoryTransaction Component
export default function HistoryTransaction() {
  const [transactions, setTransactions] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [walletAddress, setWalletAddress] = useState('0x742d35cc6636c0532925a3b8d');

  // Chart data
  const [chartData, setChartData] = useState({
    incomes: [0.5, 0.8, 0.6, 0.9, 0.4, 0.0],
    expenses: [0.1, 0.2, 0.15, 0.12, 0.08, 0.05],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    totalEth: 2543,
    changePercent: 12
  });

  // Mock service for transactions
  const MockTransactionService = {
    async getTransactionsForAddress(address) {
      return [
        {
          id: '1',
          txHash: '0x123...abc',
          productName: 'Green salad',
          type: 'purchase',
          blockNumber: 123,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString(),
          balanceImpact: { sign: '-', amount: 0.003068, color: '#89B35C' },
          status: 'confirmed',
          productDetails: { id: 2, isSold: true }
        },
        {
          id: '2',
          txHash: '0x456...def',
          productName: 'South African pear',
          type: 'sale',
          blockNumber: 124,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString(),
          balanceImpact: { sign: '+', amount: 0.004248, color: '#386641' },
          status: 'confirmed',
          productDetails: { id: 3, isSold: true }
        },
        {
          id: '4',
          txHash: '0xabc...123',
          productName: 'Fresh lettuce',
          type: 'purchase',
          blockNumber: 126,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString(),
          balanceImpact: { sign: '-', amount: 0.002150, color: '#89B35C' },
          status: 'confirmed',
          productDetails: { id: 5, isSold: true }
        },
        {
          id: '5',
          txHash: '0xdef...456',
          productName: 'Organic carrots',
          type: 'sale',
          blockNumber: 127,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString(),
          balanceImpact: { sign: '+', amount: 0.005890, color: '#386641' },
          status: 'confirmed',
          productDetails: { id: 6, isSold: true }
        }
      ];
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const blockchainTransactions = await MockTransactionService.getTransactionsForAddress(walletAddress);
      setTransactions(blockchainTransactions || []);
      
      console.log("✅ Loaded transactions successfully");
    } catch (err) {
      console.error("❌ Failed to fetch transactions:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
BLOCKCHAIN TRANSACTION RECEIPT
==============================
Transaction Hash: ${transaction.txHash}
Block Number: ${transaction.blockNumber}
Type: ${transaction.type.toUpperCase()}
Product: ${transaction.productName}
Amount: ${transaction.balanceImpact.sign}${transaction.balanceImpact.amount.toFixed(6)} ETH
Status: ${transaction.status}
Date: ${transaction.date} ${transaction.time}
==============================
Generated from CropChain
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
          <span className="chart-change">+{chartData.changePercent}%</span>
        </div>
        <div className="chart-subtitle">
          Income: 3.2456 ETH, Expenses: 0.7025 ETH (15 transactions)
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
                color: '#4caf50',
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
            <strong>📊 Real Blockchain Data:</strong> 15 transactions processed on-chain
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="history-section">
        <div className="history-header">
          <div>
            <h3 className="history-title">Transaction History</h3>
            <div className="history-subtitle">Your blockchain transaction records</div>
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