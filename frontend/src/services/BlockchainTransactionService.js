// frontend/src/services/BlockchainTransactionService.js
// Safe version with proper null checks and error handling

import { ethers } from "ethers";
import { 
  TRADE_CONTRACT_ADDRESS, 
  TRADE_CONTRACT_ABI, 
  RPC_URL 
} from "../constants/constants";

class BlockchainTransactionService {
  constructor() {
    this.provider = new ethers.JsonRpcProvider(RPC_URL);
    this.contract = new ethers.Contract(TRADE_CONTRACT_ADDRESS, TRADE_CONTRACT_ABI, this.provider);
  }

  // Safe formatting helpers
  safeFormatEther(value) {
    try {
      return value ? ethers.formatEther(value) : '0';
    } catch (error) {
      console.warn('Error formatting ether:', error);
      return '0';
    }
  }

  safeFormatGwei(value) {
    try {
      return value ? ethers.formatUnits(value, 'gwei') + ' gwei' : 'N/A';
    } catch (error) {
      console.warn('Error formatting gwei:', error);
      return 'N/A';
    }
  }

  // Get all transactions for a specific wallet address from blockchain only
  async getTransactionsForAddress(walletAddress) {
    try {
      console.log(`🔍 Fetching blockchain transactions for: ${walletAddress}`);
      
      const transactions = [];
      
      // Get all transaction types for this address
      const [purchases, sales, listings] = await Promise.all([
        this.getPurchaseTransactions(walletAddress),
        this.getSaleTransactions(walletAddress), 
        this.getListingTransactions(walletAddress)
      ]);
      
      // Combine all transactions
      const allTransactions = [...purchases, ...sales, ...listings];
      
      // Sort by timestamp (newest first)
      const sortedTransactions = allTransactions.sort((a, b) => b.timestamp - a.timestamp);
      
      // Calculate balance impact
      const transactionsWithBalanceImpact = this.calculateBalanceImpact(sortedTransactions, walletAddress);
      
      console.log(`✅ Found ${transactionsWithBalanceImpact.length} blockchain transactions`);
      return transactionsWithBalanceImpact;
      
    } catch (error) {
      console.error("❌ Error fetching blockchain transactions:", error);
      return [];
    }
  }

  // Get purchases made by this address (money out)
  async getPurchaseTransactions(walletAddress) {
    try {
      const filter = this.contract.filters.ProductPurchased(null, walletAddress);
      const events = await this.contract.queryFilter(filter, -1000); // Last 1000 blocks
      
      const transactions = [];
      
      for (const event of events) {
        try {
          const [block, txReceipt, productDetails] = await Promise.all([
            this.provider.getBlock(event.blockNumber).catch(() => null),
            this.provider.getTransactionReceipt(event.transactionHash).catch(() => null),
            this.getProductDetails(event.args[0]).catch(() => null) // Product ID
          ]);
          
          if (!block || !txReceipt) {
            console.warn(`Skipping transaction ${event.transactionHash} - missing block or receipt`);
            continue;
          }
          
          transactions.push({
            id: `purchase_${event.transactionHash}`,
            type: 'purchase',
            txHash: event.transactionHash,
            productId: event.args[0]?.toString() || 'Unknown',
            productName: productDetails?.name || `Product #${event.args[0] || 'Unknown'}`,
            buyer: event.args[1] || walletAddress,
            seller: event.args[2] || 'Unknown', 
            amount: parseFloat(this.safeFormatEther(event.args[3])), // Price paid
            date: new Date(block.timestamp * 1000).toLocaleDateString(),
            time: new Date(block.timestamp * 1000).toLocaleTimeString(),
            timestamp: new Date(block.timestamp * 1000),
            blockNumber: event.blockNumber,
            gasUsed: txReceipt.gasUsed?.toString() || '0',
            gasPrice: this.safeFormatGwei(txReceipt.gasPrice),
            status: txReceipt.status === 1 ? 'Success' : 'Failed',
            fromAddress: walletAddress,
            toAddress: event.args[2] || 'Unknown', // Seller
            productDetails: productDetails || {}
          });
        } catch (txError) {
          console.warn(`Error processing purchase transaction ${event.transactionHash}:`, txError);
        }
      }
      
      return transactions;
    } catch (error) {
      console.error("❌ Error fetching purchase transactions:", error);
      return [];
    }
  }

  // Get sales made by this address (money in)
  async getSaleTransactions(walletAddress) {
    try {
      const filter = this.contract.filters.ProductPurchased(null, null, walletAddress);
      const events = await this.contract.queryFilter(filter, -50000);
      
      const transactions = [];
      
      for (const event of events) {
        try {
          const [block, txReceipt, productDetails] = await Promise.all([
            this.provider.getBlock(event.blockNumber).catch(() => null),
            this.provider.getTransactionReceipt(event.transactionHash).catch(() => null),
            this.getProductDetails(event.args[0]).catch(() => null) // Product ID
          ]);
          
          if (!block || !txReceipt) {
            console.warn(`Skipping transaction ${event.transactionHash} - missing block or receipt`);
            continue;
          }
          
          transactions.push({
            id: `sale_${event.transactionHash}`,
            type: 'sale',
            txHash: event.transactionHash,
            productId: event.args[0]?.toString() || 'Unknown',
            productName: productDetails?.name || `Product #${event.args[0] || 'Unknown'}`,
            buyer: event.args[1] || 'Unknown',
            seller: event.args[2] || walletAddress,
            amount: parseFloat(this.safeFormatEther(event.args[3])), // Price received
            date: new Date(block.timestamp * 1000).toLocaleDateString(),
            time: new Date(block.timestamp * 1000).toLocaleTimeString(),
            timestamp: new Date(block.timestamp * 1000),
            blockNumber: event.blockNumber,
            gasUsed: txReceipt.gasUsed?.toString() || '0',
            gasPrice: this.safeFormatGwei(txReceipt.gasPrice),
            status: txReceipt.status === 1 ? 'Success' : 'Failed',
            fromAddress: event.args[1] || 'Unknown', // Buyer
            toAddress: walletAddress,
            productDetails: productDetails || {}
          });
        } catch (txError) {
          console.warn(`Error processing sale transaction ${event.transactionHash}:`, txError);
        }
      }
      
      return transactions;
    } catch (error) {
      console.error("❌ Error fetching sale transactions:", error);
      return [];
    }
  }

  // Get product listings by this address (no money involved, just gas)
  async getListingTransactions(walletAddress) {
    try {
      const filter = this.contract.filters.ProductListed(null, null, null, walletAddress);
      const events = await this.contract.queryFilter(filter, -50000);
      
      const transactions = [];
      
      for (const event of events) {
        try {
          const [block, txReceipt, productDetails] = await Promise.all([
            this.provider.getBlock(event.blockNumber).catch(() => null),
            this.provider.getTransactionReceipt(event.transactionHash).catch(() => null),
            this.getProductDetails(event.args[0]).catch(() => null) // Product ID
          ]);
          
          if (!block || !txReceipt) {
            console.warn(`Skipping transaction ${event.transactionHash} - missing block or receipt`);
            continue;
          }
          
          transactions.push({
            id: `listing_${event.transactionHash}`,
            type: 'listing',
            txHash: event.transactionHash,
            productId: event.args[0]?.toString() || 'Unknown',
            productName: event.args[1] || `Product #${event.args[0] || 'Unknown'}`,
            seller: event.args[3] || walletAddress,
            amount: 0, // No money transferred, just gas cost
            price: parseFloat(this.safeFormatEther(event.args[2])), // Listed price
            date: new Date(block.timestamp * 1000).toLocaleDateString(),
            time: new Date(block.timestamp * 1000).toLocaleTimeString(),
            timestamp: new Date(block.timestamp * 1000),
            blockNumber: event.blockNumber,
            gasUsed: txReceipt.gasUsed?.toString() || '0',
            gasPrice: this.safeFormatGwei(txReceipt.gasPrice),
            status: txReceipt.status === 1 ? 'Success' : 'Failed',
            fromAddress: walletAddress,
            toAddress: TRADE_CONTRACT_ADDRESS,
            productDetails: productDetails || {
              name: event.args[1] || 'Unknown',
              price: event.args[2] || '0',
              seller: event.args[3] || walletAddress
            }
          });
        } catch (txError) {
          console.warn(`Error processing listing transaction ${event.transactionHash}:`, txError);
        }
      }
      
      return transactions;
    } catch (error) {
      console.error("❌ Error fetching listing transactions:", error);
      return [];
    }
  }

  // Get detailed product information from blockchain
  async getProductDetails(productId) {
    try {
      if (!productId) return null;
      
      const product = await this.contract.getProduct(productId);
      return {
        id: product[0]?.toString() || productId.toString(),
        name: product[1] || `Product #${productId}`,
        price: product[2] || '0',
        seller: product[3] || '0x0',
        buyer: product[4] || '0x0',
        isSold: product[5] || false,
        priceETH: this.safeFormatEther(product[2])
      };
    } catch (error) {
      console.warn(`⚠️ Could not fetch product ${productId} details:`, error.message);
      return {
        id: productId?.toString() || 'Unknown',
        name: `Product #${productId || 'Unknown'}`,
        price: '0',
        seller: '0x0',
        buyer: '0x0',
        isSold: false,
        priceETH: '0'
      };
    }
  }

  // Calculate balance impact (income vs outcome) for each transaction
  calculateBalanceImpact(transactions, walletAddress) {
    return transactions.map(tx => {
      const walletLower = walletAddress.toLowerCase();
      
      let isIncome = false;
      let isOutcome = false;
      let displayAmount = tx.amount || 0;
      
      if (tx.type === 'sale') {
        // User sold something - money IN
        isIncome = true;
        isOutcome = false;
      } else if (tx.type === 'purchase') {
        // User bought something - money OUT  
        isIncome = false;
        isOutcome = true;
      } else if (tx.type === 'listing') {
        // User listed something - only gas cost (minimal)
        isIncome = false;
        isOutcome = true;
        // Calculate gas cost safely
        try {
          const gasUsed = parseFloat(tx.gasUsed || '0');
          const gasPriceGwei = tx.gasPrice && tx.gasPrice !== 'N/A' ? 
            parseFloat(tx.gasPrice.replace(' gwei', '')) : 0;
          displayAmount = (gasUsed * gasPriceGwei) / 1e9; // Convert to ETH
        } catch (gasError) {
          displayAmount = 0;
        }
      }
      
      return {
        ...tx,
        balanceImpact: {
          isIncome,
          isOutcome,
          amount: displayAmount,
          sign: isIncome ? '+' : '-',
          color: isIncome ? '#4caf50' : '#f44336', // Green for income, red for outcome
          type: tx.type
        }
      };
    });
  }

  // Get financial summary from blockchain data only
  async getFinancialSummary(walletAddress) {
    try {
      const transactions = await this.getTransactionsForAddress(walletAddress);
      
      const summary = {
        totalTransactions: transactions.length,
        totalIncome: 0,
        totalOutcome: 0,
        totalSales: 0,
        totalPurchases: 0,
        totalListings: 0,
        netBalance: 0,
        recentActivity: transactions.slice(0, 5),
        monthlyData: this.calculateMonthlyData(transactions),
        typeBreakdown: {
          sales: transactions.filter(tx => tx.type === 'sale').length,
          purchases: transactions.filter(tx => tx.type === 'purchase').length,
          listings: transactions.filter(tx => tx.type === 'listing').length
        }
      };
      
      transactions.forEach(tx => {
        const amount = tx.balanceImpact?.amount || 0;
        if (tx.balanceImpact?.isIncome) {
          summary.totalIncome += amount;
          if (tx.type === 'sale') summary.totalSales += amount;
        } else if (tx.balanceImpact?.isOutcome) {
          summary.totalOutcome += amount;
          if (tx.type === 'purchase') summary.totalPurchases += amount;
        }
      });
      
      summary.netBalance = summary.totalIncome - summary.totalOutcome;
      
      return summary;
    } catch (error) {
      console.error("❌ Error calculating financial summary:", error);
      return {
        totalTransactions: 0,
        totalIncome: 0,
        totalOutcome: 0,
        totalSales: 0,
        totalPurchases: 0,
        netBalance: 0,
        recentActivity: [],
        monthlyData: [],
        typeBreakdown: { sales: 0, purchases: 0, listings: 0 }
      };
    }
  }

  // Calculate monthly transaction data for charts
  calculateMonthlyData(transactions) {
    try {
      const monthlyData = {};
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      
      // Initialize current year months
      const currentYear = new Date().getFullYear();
      months.forEach(month => {
        monthlyData[month] = { income: 0, expenses: 0 };
      });
      
      transactions.forEach(tx => {
        try {
          const txYear = tx.timestamp?.getFullYear();
          if (txYear === currentYear && tx.balanceImpact) {
            const month = months[tx.timestamp.getMonth()];
            const amount = tx.balanceImpact.amount || 0;
            
            if (tx.balanceImpact.isIncome) {
              monthlyData[month].income += amount;
            } else if (tx.balanceImpact.isOutcome) {
              monthlyData[month].expenses += amount;
            }
          }
        } catch (txError) {
          console.warn('Error processing transaction for monthly data:', txError);
        }
      });
      
      return months.map(month => ({
        month,
        income: Math.round(monthlyData[month].income * 1000), // Convert to smaller units for display
        expenses: Math.round(monthlyData[month].expenses * 1000)
      }));
    } catch (error) {
      console.error('Error calculating monthly data:', error);
      return [];
    }
  }

  // Get current wallet balance from blockchain
  async getWalletBalance(walletAddress) {
    try {
      const balance = await this.provider.getBalance(walletAddress);
      const ethAmount = parseFloat(this.safeFormatEther(balance));
      return {
        eth: ethAmount,
        wei: balance?.toString() || '0',
        formatted: `ETH ${ethAmount.toFixed(6)}`
      };
    } catch (error) {
      console.error("❌ Error getting wallet balance:", error);
      return { eth: 0, wei: '0', formatted: 'ETH 0' };
    }
  }

  // Get transaction receipt details
  async getTransactionReceipt(txHash) {
    try {
      const [receipt, transaction] = await Promise.all([
        this.provider.getTransactionReceipt(txHash),
        this.provider.getTransaction(txHash)
      ]);
      
      if (!receipt || !transaction) return null;
      
      const block = await this.provider.getBlock(receipt.blockNumber);
      
      return {
        txHash: receipt.transactionHash,
        blockNumber: receipt.blockNumber,
        blockHash: receipt.blockHash,
        gasUsed: receipt.gasUsed?.toString() || '0',
        gasPrice: this.safeFormatGwei(transaction.gasPrice),
        status: receipt.status === 1 ? 'Success' : 'Failed',
        timestamp: block ? new Date(block.timestamp * 1000) : new Date(),
        from: transaction.from,
        to: transaction.to,
        value: this.safeFormatEther(transaction.value),
        confirmations: await transaction.confirmations?.() || 0
      };
    } catch (error) {
      console.error("❌ Error getting transaction receipt:", error);
      return null;
    }
  }

  // Subscribe to real-time blockchain events
  subscribeToEvents(walletAddress, callback) {
    try {
      console.log(`🔔 Subscribing to blockchain events for: ${walletAddress}`);
      
      // Listen for purchases by this wallet
      const purchaseFilter = this.contract.filters.ProductPurchased(null, walletAddress);
      this.contract.on(purchaseFilter, async (productId, buyer, seller, price, event) => {
        try {
          console.log('🛒 New purchase detected on blockchain!');
          const productDetails = await this.getProductDetails(productId);
          callback({
            type: 'purchase',
            productId: productId?.toString() || 'Unknown',
            productName: productDetails?.name || 'Unknown Product',
            buyer,
            seller,
            price: this.safeFormatEther(price),
            txHash: event?.transactionHash || 'Unknown',
            balanceImpact: { isIncome: false, isOutcome: true }
          });
        } catch (error) {
          console.error('Error handling purchase event:', error);
        }
      });
      
      // Listen for sales by this wallet  
      const salesFilter = this.contract.filters.ProductPurchased(null, null, walletAddress);
      this.contract.on(salesFilter, async (productId, buyer, seller, price, event) => {
        try {
          console.log('💰 New sale detected on blockchain!');
          const productDetails = await this.getProductDetails(productId);
          callback({
            type: 'sale',
            productId: productId?.toString() || 'Unknown',
            productName: productDetails?.name || 'Unknown Product',
            buyer,
            seller,
            price: this.safeFormatEther(price),
            txHash: event?.transactionHash || 'Unknown',
            balanceImpact: { isIncome: true, isOutcome: false }
          });
        } catch (error) {
          console.error('Error handling sale event:', error);
        }
      });
      
      // Listen for product listings by this wallet
      const listingFilter = this.contract.filters.ProductListed(null, null, null, walletAddress);
      this.contract.on(listingFilter, (productId, name, price, seller, event) => {
        try {
          console.log('📝 New product listing detected on blockchain!');
          callback({
            type: 'listing',
            productId: productId?.toString() || 'Unknown',
            productName: name || 'Unknown Product',
            seller,
            price: this.safeFormatEther(price),
            txHash: event?.transactionHash || 'Unknown',
            balanceImpact: { isIncome: false, isOutcome: true }
          });
        } catch (error) {
          console.error('Error handling listing event:', error);
        }
      });
    } catch (error) {
      console.error('Error subscribing to events:', error);
    }
  }

  // Unsubscribe from events
  removeAllListeners() {
    try {
      this.contract.removeAllListeners();
    } catch (error) {
      console.warn('Error removing listeners:', error);
    }
  }
}

// Export singleton instance
export default new BlockchainTransactionService();