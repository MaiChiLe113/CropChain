import React, { useEffect, useState } from "react";

// Mock blockchain service for the component
const MockBlockchainService = {
  async getWalletBalance(address) {
    return { formatted: 'ETH 2.5431' };
  },
  
  async getFinancialSummary(address) {
    return {
      totalIncome: 3.2456,
      totalOutcome: 0.7025,
      netBalance: 2.5431,
      totalTransactions: 15,
      typeBreakdown: {
        sales: 8,
        purchases: 7,
        listings: 3
      }
    };
  }
};

const StatCard = ({ title, amount, change, isPositive, subtitle }) => (
  <div className="stat-card">
    <div className="stat-content">
      <div className="stat-main">
        <div className="stat-title">{title}</div>
        <div className="stat-amount">{amount}</div>
        {subtitle && <div className="stat-subtitle">{subtitle}</div>}
      </div>
      <div className="stat-change-container">
        <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? "↑" : "↓"} {change}%
        </div>
      </div>
    </div>
  </div>
);

export default function FinanceSummary({ walletAddress = '0x742d35cc6636c0532925a3b8d' }) {
  const [balance, setBalance] = useState("...");
  const [financialData, setFinancialData] = useState({
    totalIncome: 0,
    totalOutcome: 0,
    netBalance: 0,
    transactionCount: 0,
    salesCount: 0,
    purchaseCount: 0,
    listingCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFinancialData = async () => {
      if (!walletAddress) return;

      try {
        setLoading(true);

        // Get current wallet balance
        const balanceData = await MockBlockchainService.getWalletBalance(walletAddress);
        setBalance(balanceData.formatted);

        // Get financial summary from blockchain transactions
        const summary = await MockBlockchainService.getFinancialSummary(walletAddress);

        setFinancialData({
          totalIncome: summary.totalIncome,
          totalOutcome: summary.totalOutcome,
          netBalance: summary.netBalance,
          transactionCount: summary.totalTransactions,
          salesCount: summary.typeBreakdown.sales,
          purchaseCount: summary.typeBreakdown.purchases,
          listingCount: summary.typeBreakdown.listings
        });

        console.log("Financial summary loaded:", summary);

      } catch (err) {
        console.error("Error fetching financial data:", err);
        setBalance("ETH 0");
      } finally {
        setLoading(false);
      }
    };

    fetchFinancialData();
  }, [walletAddress]);

  // Calculate percentage changes (mock calculation since we don't have historical data)
  const calculateChange = (value, type) => {
    // For demo purposes, calculate based on transaction activity
    if (financialData.transactionCount === 0) return 0;

    switch (type) {
      case 'balance':
        return financialData.netBalance > 0 ? 12.5 : -5.2;
      case 'income':
        return financialData.salesCount > 0 ? 27 : 0;
      case 'expenses':
        return financialData.purchaseCount > 0 ? 23.75 : 0;
      default:
        return 0;
    }
  };

  if (loading) {
    return (
      <div className="balance-card-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <h3 className="loading-text">Loading Financial Overview...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="balance-card-container">
      <style jsx>{`
        .balance-card-container {
          padding: 20px;
          font-family: 'Gabarito', Arial, sans-serif;
        }

        .balance-card-title {
          font-size: 2rem;
          margin-bottom: 20px;
          color: #295331;
          font-weight: bold;
          font-family: 'Gabarito', Arial, sans-serif;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 20px;
        }

        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          height: 100%;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        .stat-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 100%;
        }

        .stat-main {
          flex: 1;
        }

        .stat-title {
          font-size: 0.9rem;
          color: #295331;
          font-weight: bold;
          margin-bottom: 8px;
          font-family: 'Gabarito', Arial, sans-serif;
        }

        .stat-amount {
          font-size: 2rem;
          font-weight: bold;
          color: #041f14ff;
          margin-bottom: 5px;
          font-family: 'Gabarito', Arial, sans-serif;
        }

        .stat-subtitle {
          font-size: 0.8rem;
          color: #666;
        }

        .stat-change-container {
          text-align: right;
        }

        .stat-change {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.85rem;
          font-weight: 500;
          display: inline-block;
        }

        .stat-change.positive {
          background: #E6F4EA;
          color: #1A7F37;
        }

        .stat-change.negative {
          background: #FDECEA;
          color: #D32F2F;
        }

        .blockchain-summary {
          margin-top: 20px;
          padding: 20px;
          background: #e3f2fd;
          border-radius: 8px;
        }

        .summary-title {
          font-size: 0.9rem;
          color: #113d09ff;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .summary-item {
          font-size: 0.9rem;
          color: #10330bff;
          margin-bottom: 4px;
        }

        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }

        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #229c34ff;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 16px;
        }

        .loading-text {
          color: #295331;
          font-weight: bold;
          font-family: 'Gabarito', Arial, sans-serif;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .balance-card-title {
            font-size: 1.5rem;
          }
          
          .stat-amount {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <h3 className="balance-card-title">
        Your Blockchain Financial Overview
      </h3>

      <div className="stats-grid">
        {/* Current Balance */}
        <StatCard
          title="Current Balance"
          amount={balance}
          change={calculateChange(financialData.netBalance, 'balance').toFixed(1)}
          isPositive={financialData.netBalance >= 0}
          subtitle={`Net: ${financialData.netBalance >= 0 ? '+' : ''}${financialData.netBalance.toFixed(6)} ETH`}
        />

        {/* Total Income (from sales) */}
        <StatCard
          title="Sales Revenue"
          amount={`ETH ${financialData.totalIncome.toFixed(4)}`}
          change={calculateChange(financialData.totalIncome, 'income').toFixed(0)}
          isPositive={true}
          subtitle={`${financialData.salesCount} completed sales`}
        />

        {/* Total Expenses (from purchases) */}
        <StatCard
          title="Purchase Spending"
          amount={`ETH ${financialData.totalOutcome.toFixed(4)}`}
          change={calculateChange(financialData.totalOutcome, 'expenses').toFixed(1)}
          isPositive={false}
          subtitle={`${financialData.purchaseCount} purchases made`}
        />

        {/* Transaction Activity */}
        <StatCard
          title="Total Activity"
          amount={`${financialData.transactionCount} transactions`}
          change={financialData.transactionCount > 0 ? "100" : "0"}
          isPositive={true}
          subtitle={`nice`}
        />
      </div>

      {/* Additional blockchain info */}
      {financialData.transactionCount > 0 && (
        <div className="blockchain-summary">
          <div className="summary-title">
             Blockchain Activity Summary
          </div>
          <div className="summary-item">
            • Sales: {financialData.salesCount} transactions (+{financialData.totalIncome.toFixed(6)} ETH)
          </div>
          <div className="summary-item">
            • Purchases: {financialData.purchaseCount} transactions (-{financialData.totalOutcome.toFixed(6)} ETH)
          </div>
          <div className="summary-item">
            • Net Position: {financialData.netBalance >= 0 ? 'Profitable' : 'Net Spending'} ({financialData.netBalance >= 0 ? '+' : ''}{financialData.netBalance.toFixed(6)} ETH)
          </div>
        </div>
      )}
    </div>
  );
}