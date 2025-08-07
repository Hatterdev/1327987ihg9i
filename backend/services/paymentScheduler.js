const cron = require('node-cron');
const { web3Service } = require('./web3Service');
const fileManager = require('../utils/fileManager');
const logger = require('../utils/logger');

class PaymentScheduler {
  constructor() {
    this.companyWallet = process.env.COMPANY_WALLET;
    this.companyPrivateKey = process.env.COMPANY_PRIVATE_KEY;
  }

  scheduleMonthlyPayments() {
    // Schedule for 10th of every month at 10:00 AM
    cron.schedule('0 10 10 * *', async () => {
      logger.info('Starting monthly payment process...');
      try {
        await this.processMonthlyPayments();
      } catch (error) {
        logger.error('Error in monthly payment process:', error);
      }
    });

    logger.info('Monthly payment scheduler initialized for 10th of each month at 10:00 AM');
  }

  async processMonthlyPayments() {
    try {
      const stakesData = await fileManager.readJSON('stakes.json');
      const depositsData = await fileManager.readJSON('deposits.json');
      
      const activeStakes = stakesData.stakes.filter(stake => stake.status === 'active');
      const payments = [];

      for (const stake of activeStakes) {
        const monthlyReward = this.calculateMonthlyReward(stake);
        
        if (monthlyReward > 0) {
          payments.push({
            address: stake.walletAddress,
            amount: monthlyReward,
            stakeId: stake.id,
            planName: stake.plan.name
          });
        }
      }

      if (payments.length > 0) {
        logger.info(`Processing ${payments.length} monthly payments`);
        const results = await web3Service.sendMultipleTransactions(
          payments, 
          this.companyPrivateKey
        );

        // Update stakes with payment information
        await this.updateStakesWithPayments(results);
        
        // Log payment summary
        const successful = results.filter(r => r.success).length;
        const failed = results.filter(r => !r.success).length;
        
        logger.info(`Monthly payments completed: ${successful} successful, ${failed} failed`);
      } else {
        logger.info('No monthly payments to process');
      }
    } catch (error) {
      logger.error('Error processing monthly payments:', error);
    }
  }

  calculateMonthlyReward(stake) {
    const plan = stake.plan;
    const monthlyRate = plan.monthlyRate || 0;
    return stake.amount * monthlyRate;
  }

  async updateStakesWithPayments(paymentResults) {
    try {
      const stakesData = await fileManager.readJSON('stakes.json');
      
      for (const result of paymentResults) {
        const stakeIndex = stakesData.stakes.findIndex(s => s.id === result.stakeId);
        
        if (stakeIndex !== -1) {
          const stake = stakesData.stakes[stakeIndex];
          
          if (result.success) {
            stake.claimedRewards += result.amount;
            stake.lastPaymentDate = new Date().toISOString();
            stake.lastPaymentTxHash = result.txHash;
          }
          
          // Add payment record
          if (!stake.paymentHistory) {
            stake.paymentHistory = [];
          }
          
          stake.paymentHistory.push({
            date: new Date().toISOString(),
            amount: result.amount,
            success: result.success,
            txHash: result.txHash || null,
            error: result.error || null
          });
        }
      }
      
      stakesData.lastUpdated = new Date().toISOString();
      await fileManager.writeJSON('stakes.json', stakesData);
    } catch (error) {
      logger.error('Error updating stakes with payments:', error);
    }
  }

  // Manual payment trigger for admin
  async triggerManualPayments() {
    logger.info('Manual payment process triggered');
    return await this.processMonthlyPayments();
  }
}

const paymentScheduler = new PaymentScheduler();

module.exports = {
  scheduleMonthlyPayments: () => paymentScheduler.scheduleMonthlyPayments(),
  paymentScheduler
};