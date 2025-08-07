const express = require('express');
const Joi = require('joi');
const fileManager = require('../utils/fileManager');
const logger = require('../utils/logger');
const { web3Service } = require('../services/web3Service');

const router = express.Router();

// Validation schemas
const walletSchema = Joi.object({
  walletAddress: Joi.string().required().custom((value, helpers) => {
    if (!web3Service.isValidAddress(value)) {
      return helpers.error('any.invalid');
    }
    return value.toLowerCase();
  })
});

// Check if wallet is authorized
router.post('/check-wallet', async (req, res) => {
  try {
    const { error, value } = walletSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        error: 'Invalid wallet address',
        details: error.details 
      });
    }

    const { walletAddress } = value;
    const whitelistData = await fileManager.readJSON('whitelist.json');
    
    const authorizedWallet = whitelistData.authorizedWallets.find(
      w => w.wallet.toLowerCase() === walletAddress
    );

    if (!authorizedWallet) {
      return res.status(403).json({ 
        error: 'Wallet not authorized',
        message: 'This wallet is not in the authorized list'
      });
    }

    if (authorizedWallet.status !== 'active') {
      return res.status(403).json({ 
        error: 'Wallet inactive',
        message: 'This wallet has been deactivated'
      });
    }

    logger.info(`Authorized wallet access: ${walletAddress}`);
    
    res.json({
      authorized: true,
      user: {
        name: authorizedWallet.name,
        walletAddress: authorizedWallet.wallet,
        joinDate: authorizedWallet.joinDate,
        status: authorizedWallet.status
      }
    });
  } catch (error) {
    logger.error('Error checking wallet authorization:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user profile
router.get('/profile/:walletAddress', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.toLowerCase();
    
    if (!web3Service.isValidAddress(walletAddress)) {
      return res.status(400).json({ error: 'Invalid wallet address' });
    }

    const whitelistData = await fileManager.readJSON('whitelist.json');
    const depositsData = await fileManager.readJSON('deposits.json');
    const stakesData = await fileManager.readJSON('stakes.json');
    
    const authorizedWallet = whitelistData.authorizedWallets.find(
      w => w.wallet.toLowerCase() === walletAddress
    );

    if (!authorizedWallet) {
      return res.status(403).json({ error: 'Wallet not authorized' });
    }

    const userStakes = stakesData.stakes.filter(
      s => s.walletAddress.toLowerCase() === walletAddress
    );

    const totalStaked = userStakes.reduce((sum, stake) => sum + stake.amount, 0);
    const totalRewards = userStakes.reduce((sum, stake) => sum + stake.claimedRewards, 0);
    const activeStakes = userStakes.filter(s => s.status === 'active').length;

    res.json({
      user: {
        name: authorizedWallet.name,
        walletAddress: authorizedWallet.wallet,
        joinDate: authorizedWallet.joinDate,
        status: authorizedWallet.status,
        totalStaked,
        totalRewards,
        activeStakes,
        currentRewardCurrency: 'FTC'
      },
      stakes: userStakes
    });
  } catch (error) {
    logger.error('Error getting user profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;