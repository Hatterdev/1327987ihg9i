import api from './api';

export interface Deposit {
  id: string;
  walletAddress: string;
  amount: number;
  currency: string;
  txHash: string;
  timestamp: string;
  status: string;
}

export interface DepositHistory {
  deposits: Deposit[];
  totalBalance: number;
  currency: string;
}

class DepositService {
  async getCompanyWallet(): Promise<string> {
    try {
      const response = await api.get('/api/deposits/company-wallet');
      return response.data.companyWallet;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao obter endereço da empresa');
    }
  }

  async getDepositHistory(walletAddress: string): Promise<DepositHistory> {
    try {
      const response = await api.get(`/api/deposits/history/${walletAddress}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao obter histórico de depósitos');
    }
  }

  async getDepositStatus(txHash: string): Promise<any> {
    try {
      const response = await api.get(`/api/deposits/status/${txHash}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao verificar status do depósito');
    }
  }
}

export const depositService = new DepositService();