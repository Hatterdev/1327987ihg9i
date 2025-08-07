import { useState, useEffect, useCallback } from 'react';
import { stakingService } from '../services/stakingService';
import { StakingPlan, StakeEntry } from '../types';

interface UseStakingReturn {
  plans: StakingPlan[];
  stakes: StakeEntry[];
  isLoading: boolean;
  error: string | null;
  loadPlans: () => Promise<void>;
  loadStakes: (walletAddress: string) => Promise<void>;
  createStake: (walletAddress: string, planId: string, amount: number) => Promise<void>;
}

export const useStaking = (): UseStakingReturn => {
  const [plans, setPlans] = useState<StakingPlan[]>([]);
  const [stakes, setStakes] = useState<StakeEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPlans = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const plansData = await stakingService.getPlans();
      setPlans(plansData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadStakes = useCallback(async (walletAddress: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const stakesData = await stakingService.getWalletStakes(walletAddress);
      // Convert date strings to Date objects
      const processedStakes = stakesData.map(stake => ({
        ...stake,
        startDate: new Date(stake.startDate),
        endDate: new Date(stake.endDate),
      }));
      setStakes(processedStakes);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createStake = useCallback(async (walletAddress: string, planId: string, amount: number) => {
    setIsLoading(true);
    setError(null);

    try {
      await stakingService.createStake({
        walletAddress,
        planId,
        amount,
      });
      // Reload stakes after creating new one
      await loadStakes(walletAddress);
    } catch (err: any) {
      setError(err.message);
      throw err; // Re-throw to handle in component
    } finally {
      setIsLoading(false);
    }
  }, [loadStakes]);

  return {
    plans,
    stakes,
    isLoading,
    error,
    loadPlans,
    loadStakes,
    createStake,
  };
};