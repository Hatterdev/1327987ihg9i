const { Web3 } = require('web3');
const logger = require('../utils/logger');

class Web3Service {
  constructor() {
    this.web3 = null;
    this.companyWallet = process.env.COMPANY_WALLET;
    this.companyPrivateKey = process.env.COMPANY_PRIVATE_KEY;
  }

  async initializeWeb3() {
    try {
      const providerUrl = process.env.WEB3_PROVIDER_URL;
      if (!providerUrl) {
        throw new Error('WEB3_PROVIDER_URL not configured');
      }

      this.web3 = new Web3(providerUrl);
      
      // Test connection
      const blockNumber = await this.web3.eth.getBlockNumber();
      logger.info(`Connected to blockchain, latest block: ${blockNumber}`);
      
      return true;
    } catch (error) {
      logger.error('Failed to initialize Web3:', error);
      throw error;
    }
  }

  async getBalance(address) {
    try {
      const balance = await this.web3.eth.getBalance(address);
      return this.web3.utils.fromWei(balance, 'ether');
    } catch (error) {
      logger.error(`Error getting balance for ${address}:`, error);
      throw error;
    }
  }

  async getTransactionHistory(address, fromBlock = 'latest', toBlock = 'latest') {
    try {
      // Get transactions to the company wallet
      const latestBlock = await this.web3.eth.getBlockNumber();
      const fromBlockNumber = fromBlock === 'latest' ? latestBlock - 1000 : fromBlock;
      
      const transactions = [];
      
      for (let i = fromBlockNumber; i <= latestBlock; i++) {
        try {
          const block = await this.web3.eth.getBlock(i, true);
          if (block && block.transactions) {
            const relevantTxs = block.transactions.filter(tx => 
              tx.to && tx.to.toLowerCase() === address.toLowerCase()
            );
            transactions.push(...relevantTxs);
          }
        } catch (blockError) {
          // Skip blocks that can't be retrieved
          continue;
        }
      }
      
      return transactions;
    } catch (error) {
      logger.error(`Error getting transaction history for ${address}:`, error);
      throw error;
    }
  }

  async sendTransaction(to, amount, privateKey) {
    try {
      const account = this.web3.eth.accounts.privateKeyToAccount(privateKey);
      this.web3.eth.accounts.wallet.add(account);

      const gasPrice = await this.web3.eth.getGasPrice();
      const nonce = await this.web3.eth.getTransactionCount(account.address);

      const transaction = {
        from: account.address,
        to: to,
        value: this.web3.utils.toWei(amount.toString(), 'ether'),
        gas: 21000,
        gasPrice: gasPrice,
        nonce: nonce
      };

      const signedTx = await this.web3.eth.accounts.signTransaction(transaction, privateKey);
      const receipt = await this.web3.eth.sendSignedTransaction(signedTx.rawTransaction);
      
      logger.info(`Transaction sent: ${receipt.transactionHash}`);
      return receipt;
    } catch (error) {
      logger.error('Error sending transaction:', error);
      throw error;
    }
  }

  async sendMultipleTransactions(recipients, privateKey) {
    const results = [];
    
    for (const recipient of recipients) {
      try {
        const receipt = await this.sendTransaction(
          recipient.address, 
          recipient.amount, 
          privateKey
        );
        results.push({
          address: recipient.address,
          amount: recipient.amount,
          success: true,
          txHash: receipt.transactionHash
        });
      } catch (error) {
        logger.error(`Failed to send to ${recipient.address}:`, error);
        results.push({
          address: recipient.address,
          amount: recipient.amount,
          success: false,
          error: error.message
        });
      }
    }
    
    return results;
  }

  isValidAddress(address) {
    return this.web3.utils.isAddress(address);
  }
}

const web3Service = new Web3Service();

module.exports = {
  initializeWeb3: () => web3Service.initializeWeb3(),
  web3Service
};