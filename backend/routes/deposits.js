const express = require('express');
const Joi = require('joi');
const fileManager = require('../utils/fileManager');
const logger = require('../utils/logger');
const { web3Service } = require('../services/web3Service');

const router = express.Router();

// Get company wallet address for deposits
router.get('/company-wallet', (req, res) => {
  res.json({
    companyWallet: process.env.COMPANY_WALLET,
    message: 'Send your FTC deposits to this address'
  });
});

// Get deposit history for a wallet
router.get('/history/:walletAddress', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.toLowerCase();
    
    if (!web3Service.isValidAddress(walletAddress)) {
      return res.status(400).json({ error: 'Invalid wallet address' });
    }

    // Check if wallet is authorized
    const whitelistData = await fileManager.readJSON('whitelist.json');
    const isAuthorized = whitelistData.authorizedWallets.some(
      w => w.wallet.toLowerCase() === walletAddress
    );

    if (!isAuthorized) {
      return res.status(403).json({ error: 'Wallet not authorized' });
    }

    const depositsData = await fileManager.readJSON('deposits.json');
    
    const userDeposits = depositsData.deposits.filter(
      d => d.walletAddress.toLowerCase() === walletAddress
    );

    const totalBalance = depositsData.walletBalances[walletAddress] || 0;

    res.json({
      deposits: userDeposits,
      totalBalance,
      currency: 'FTC'
    });
  } catch (error) {
    logger.error('Error getting deposit history:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Check deposit status by transaction hash
router.get('/status/:txHash', async (req, res) => {
  try {
    const { txHash } = req.params;
    
    const depositsData = await fileManager.readJSON('deposits.json');
    const deposit = depositsData.deposits.find(d => d.txHash === txHash);

    if (!deposit) {
      return res.status(404).json({ error: 'Deposit not found' });
    }

    // Get transaction details from blockchain
    try {
      const receipt = await web3Service.web3.eth.getTransactionReceipt(txHash);
      const transaction = await web3Service.web3.eth.getTransaction(txHash);
      
      res.json({
        deposit,
        blockchain: {
          status: receipt.status ? 'confirmed' : 'failed',
          blockNumber: receipt.blockNumber,
          gasUsed: receipt.gasUsed,
          from: transaction.from,
          to: transaction.to,
          value: web3Service.web3.utils.fromWei(transaction.value, 'ether')
        }
      });
    } catch (blockchainError) {
      res.json({
        deposit,
        blockchain: null,
        note: 'Could not fetch blockchain details'
      });
    }
  } catch (error) {
    logger.error('Error checking deposit status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;