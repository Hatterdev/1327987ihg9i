const fs = require('fs').promises;
const path = require('path');
const logger = require('./logger');

class FileManager {
  constructor() {
    this.dataDir = path.join(__dirname, '../data');
  }

  async readJSON(filename) {
    try {
      const filePath = path.join(this.dataDir, filename);
      const data = await fs.readFile(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      logger.error(`Error reading ${filename}:`, error);
      throw error;
    }
  }

  async writeJSON(filename, data) {
    try {
      const filePath = path.join(this.dataDir, filename);
      await fs.writeFile(filePath, JSON.stringify(data, null, 2));
      logger.info(`Successfully wrote ${filename}`);
    } catch (error) {
      logger.error(`Error writing ${filename}:`, error);
      throw error;
    }
  }

  async ensureDataDirectory() {
    try {
      await fs.access(this.dataDir);
    } catch {
      await fs.mkdir(this.dataDir, { recursive: true });
      logger.info('Created data directory');
      
      // Initialize default data files if they don't exist
      await this.initializeDefaultFiles();
    }
  }

  async ensureLogsDirectory() {
    try {
      const logsDir = path.join(__dirname, '../logs');
      await fs.access(logsDir);
    } catch {
      await fs.mkdir(logsDir, { recursive: true });
      logger.info('Created logs directory');
    }
  }

  async initializeDefaultFiles() {
    const defaultFiles = {
      'whitelist.json': {
        authorizedWallets: [],
        lastUpdated: new Date().toISOString(),
        totalWallets: 0,
        maxWallets: 70
      },
      'deposits.json': {
        deposits: [],
        walletBalances: {},
        totalDeposits: 0,
        lastUpdated: null
      },
      'stakes.json': {
        stakes: [],
        plans: [
          {
            id: "stake-rocket",
            name: "Stake Rocket",
            duration: "12 meses",
            durationMonths: 12,
            rewards: "6% APY",
            monthlyRate: 0.005,
            description: "Seu primeiro passo para decolar. Entrada rápida, retorno seguro.",
            minAmount: 200000,
            maxAmount: 500000
          },
          {
            id: "stake-vault",
            name: "Stake Vault",
            duration: "36 meses",
            durationMonths: 36,
            rewards: "9.6% APY",
            monthlyRate: 0.008,
            description: "Trave seus tokens com inteligência. Proteção + crescimento.",
            minAmount: 200000,
            maxAmount: 500000
          },
          {
            id: "stake-multiverse",
            name: "Stake Multiverse",
            duration: "60 meses",
            durationMonths: 60,
            rewards: "14.4% APY",
            monthlyRate: 0.012,
            description: "Para os visionários do longo prazo. Um universo de recompensas.",
            minAmount: 200000,
            maxAmount: 500000
          }
        ],
        lastUpdated: null
      }
    };

    for (const [filename, defaultData] of Object.entries(defaultFiles)) {
      try {
        await this.readJSON(filename);
      } catch {
        await this.writeJSON(filename, defaultData);
        logger.info(`Created default ${filename}`);
      }
    }
  }
}

module.exports = new FileManager();