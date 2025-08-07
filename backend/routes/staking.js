const express = require('express');
const Joi = require('joi');
const fileManager = require('../utils/fileManager');
const logger = require('../utils/logger');
const { web3Service } = require('../services/web3Service');

const router = express.Router();

// Validation schemas
const stakeSchema = Joi.object({
  walletAddress: Joi.string().required(),
  planId: Joi.string().required(),
  amount: Joi.number().min(200000).max(500000).required()
});

// Get available staking plans
router.get('/plans', async (req, res) => {
  try {
    const stakesData = await fileManager.readJSON('stakes.json');
    res.json({
      plans: stakesData.plans
    });
  } catch (error) {
    logger.error('Error getting staking plans:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new stake
router.post('/create', async (req, res) => {
  try {
    const { error, value } = stakeSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        error: 'Invalid stake data',
        details: error.details 
      });
    }

    const { walletAddress, planId, amount } = value;
    
    // Check if wallet is authorized
    const whitelistData = await fileManager.readJSON('whitelist.json');
    const isAuthorized = whitelistData.authorizedWallets.some(
      w => w.wallet.toLowerCase() === walletAddress.toLowerCase()
    );

    if (!isAuthorized) {
      return res.status(403).json({ error: 'Wallet not authorized' });
    }

    // Check if user has sufficient balance
    const depositsData = await fileManager.readJSON('deposits.json');
    const userBalance = depositsData.walletBalances[walletAddress] || 0;
    
    if (userBalance < amount) {
      return res.status(400).json({ 
        error: 'Insufficient balance',
        available: userBalance,
        required: amount
      });
    }

    // Get plan details
    const stakesData = await fileManager.readJSON('stakes.json');
    const plan = stakesData.plans.find(p => p.id === planId);
    
    if (!plan) {
      return res.status(400).json({ error: 'Invalid plan ID' });
    }

    // Create stake
    const stake = {
      id: `stake_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      walletAddress,
      amount,
      currency: 'FTC',
      rewardCurrency: 'FTC',
      plan,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + (plan.durationMonths * 30 * 24 * 60 * 60 * 1000)).toISOString(),
      monthlyReward: amount * plan.monthlyRate,
      totalReward: amount * plan.monthlyRate * plan.durationMonths,
      status: 'active',
      claimedRewards: 0,
      paymentHistory: [],
      createdAt: new Date().toISOString()
    };

    stakesData.stakes.push(stake);
    stakesData.lastUpdated = new Date().toISOString();
    
    // Update user balance (deduct staked amount)
    depositsData.walletBalances[walletAddress] -= amount;
    depositsData.lastUpdated = new Date().toISOString();

    await fileManager.writeJSON('stakes.json', stakesData);
    await fileManager.writeJSON('deposits.json', depositsData);

    logger.info(`New stake created: ${stake.id} for ${walletAddress}`);

    res.json({
      success: true,
      stake,
      message: 'Stake created successfully'
    });
  } catch (error) {
    logger.error('Error creating stake:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get stakes for a wallet
router.get('/wallet/:walletAddress', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.toLowerCase();
    
    if (!web3Service.isValidAddress(walletAddress)) {
      return res.status(400).json({ error: 'Invalid wallet address' });
    }

    const stakesData = await fileManager.readJSON('stakes.json');
    
    const userStakes = stakesData.stakes.filter(
      s => s.walletAddress.toLowerCase() === walletAddress
    );

    res.json({
      stakes: userStakes
    });
  } catch (error) {
    logger.error('Error getting wallet stakes:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get stake details
router.get('/:stakeId', async (req, res) => {
  try {
    const { stakeId } = req.params;
    
    const stakesData = await fileManager.readJSON('stakes.json');
    const stake = stakesData.stakes.find(s => s.id === stakeId);

    if (!stake) {
      return res.status(404).json({ error: 'Stake not found' });
    }

    res.json({ stake });
  } catch (error) {
    logger.error('Error getting stake details:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;