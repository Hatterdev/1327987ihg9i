import { useState, useCallback } from 'react';
import { depositService, DepositHistory } from '../services/depositService';

interface UseDepositsReturn {
  depositHistory: DepositHistory | null;
  companyWallet: string | null;
  isLoading: boolean;
  error: string | null;
  loadDepositHistory: (walletAddress: string) => Promise<void>;
  loadCompanyWallet: () => Promise<void>;
}

export const useDeposits = (): UseDepositsReturn => {
  const [depositHistory, setDepositHistory] = useState<DepositHistory | null>(null);
  const [companyWallet, setCompanyWallet] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDepositHistory = useCallback(async (walletAddress: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const history = await depositService.getDepositHistory(walletAddress);
      setDepositHistory(history);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadCompanyWallet = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const wallet = await depositService.getCompanyWallet();
      setCompanyWallet(wallet);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    depositHistory,
    companyWallet,
    isLoading,
    error,
    loadDepositHistory,
    loadCompanyWallet,
  };
};