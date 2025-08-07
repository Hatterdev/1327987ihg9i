const { web3Service } = require('./web3Service');
const fileManager = require('../utils/fileManager');
const logger = require('../utils/logger');

class DepositMonitor {
  constructor() {
    this.companyWallet = process.env.COMPANY_WALLET;
    this.isMonitoring = false;
    this.lastCheckedBlock = null;
  }

  async startMonitoring() {
    if (this.isMonitoring) {
      logger.warn('Deposit monitoring already running');
      return;
    }

    this.isMonitoring = true;
    logger.info('Starting deposit monitoring...');

    // Check for deposits every 30 seconds
    setInterval(async () => {
      try {
        await this.checkForNewDeposits();
      } catch (error) {
        logger.error('Error in deposit monitoring:', error);
      }
    }, 30000);
  }

 async checkForNewDeposits() {
  try {
    const currentBlock = BigInt(await web3Service.web3.eth.getBlockNumber());
    const fromBlock = this.lastCheckedBlock 
      ? BigInt(this.lastCheckedBlock) 
      : (currentBlock - BigInt(100));

    logger.info(`Checking deposits from block ${fromBlock} to ${currentBlock}`);

    const transactions = await web3Service.getTransactionHistory(
      this.companyWallet,
      Number(fromBlock),   // <- converte se necessário
      Number(currentBlock)
    );

    if (transactions.length > 0) {
      logger.info(`Found ${transactions.length} transactions to company wallet`);
      await this.processDeposits(transactions);
    }

    this.lastCheckedBlock = currentBlock;
  } catch (error) {
    logger.error('Error checking for deposits:', error);
  }
}

  async processDeposits(transactions) {
    try {
      const depositsData = await fileManager.readJSON('deposits.json');
      const whitelistData = await fileManager.readJSON('whitelist.json');
      
      const authorizedWallets = whitelistData.authorizedWallets.map(w => w.wallet.toLowerCase());

      for (const tx of transactions) {
        const fromAddress = tx.from.toLowerCase();
        
        // Check if sender is authorized
        if (!authorizedWallets.includes(fromAddress)) {
          logger.warn(`Unauthorized deposit from ${fromAddress}`);
          continue;
        }

        // Check if we already processed this transaction
        const existingDeposit = depositsData.deposits.find(d => d.txHash === tx.hash);
        if (existingDeposit) {
          continue;
        }

        const amount = parseFloat(web3Service.web3.utils.fromWei(tx.value, 'ether'));
        
        if (amount > 0) {
          const deposit = {
            id: `deposit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            walletAddress: tx.from,
            amount: amount,
            currency: 'FTC',
            txHash: tx.hash,
            blockNumber: tx.blockNumber,
            timestamp: new Date().toISOString(),
            status: 'confirmed'
          };

          depositsData.deposits.push(deposit);

          // Update wallet balance
          if (!depositsData.walletBalances[tx.from]) {
            depositsData.walletBalances[tx.from] = 0;
          }
          depositsData.walletBalances[tx.from] += amount;
          depositsData.totalDeposits += amount;
          depositsData.lastUpdated = new Date().toISOString();

          logger.info(`Processed deposit: ${amount} FTC from ${tx.from}`);
        }
      }

      await fileManager.writeJSON('deposits.json', depositsData);
    } catch (error) {
      logger.error('Error processing deposits:', error);
    }
  }
}

const depositMonitor = new DepositMonitor();

module.exports = {
  startDepositMonitoring: () => depositMonitor.startMonitoring(),
  depositMonitor
};