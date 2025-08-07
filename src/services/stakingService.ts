import api from './api';
import { StakingPlan, StakeEntry } from '../types';

export interface CreateStakeRequest {
  walletAddress: string;
  planId: string;
  amount: number;
}

export interface CreateStakeResponse {
  success: boolean;
  stake: StakeEntry;
  message: string;
}

class StakingService {
  async getPlans(): Promise<StakingPlan[]> {
    try {
      const response = await api.get('/api/staking/plans');
      return response.data.plans;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao obter planos de staking');
    }
  }

  async createStake(data: CreateStakeRequest): Promise<CreateStakeResponse> {
    try {
      const response = await api.post('/api/staking/create', data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao criar stake');
    }
  }

  async getWalletStakes(walletAddress: string): Promise<StakeEntry[]> {
    try {
      const response = await api.get(`/api/staking/wallet/${walletAddress}`);
      return response.data.stakes;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao obter stakes da carteira');
    }
  }

  async getStakeDetails(stakeId: string): Promise<StakeEntry> {
    try {
      const response = await api.get(`/api/staking/${stakeId}`);
      return response.data.stake;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao obter detalhes do stake');
    }
  }
}

export const stakingService = new StakingService();