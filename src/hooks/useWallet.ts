import { useState, useEffect, useCallback } from 'react';
import { walletService } from '../services/walletService';
import { authService, User } from '../services/authService';

interface UseWalletReturn {
  isConnected: boolean;
  walletAddress: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => Promise<void>;
  checkAuthorization: () => Promise<void>;
}

export const useWallet = (): UseWalletReturn => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkAuthorization = useCallback(async () => {
    if (!walletAddress) return;

    setIsLoading(true);
    setError(null);

    try {
      const authResponse = await authService.checkWallet(walletAddress);
      if (authResponse.authorized) {
        const profileResponse = await authService.getUserProfile(walletAddress);
        setUser(profileResponse.user);
        authService.saveUserProfile(profileResponse.user);
        setIsConnected(true); // Só seta aqui!
      } else {
        throw new Error('Carteira não autorizada');
      }
    } catch (err: any) {
      setError(err.message);
      setUser(null);
      setIsConnected(false);
      authService.clearUserProfile();
    } finally {
      setIsLoading(false);
    }
  }, [walletAddress]);

  const connectWallet = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const address = await walletService.connectWallet();
      setWalletAddress(address);
      // Não seta isConnected aqui! Vai esperar a checkAuthorization fazer isso.
      await checkAuthorization();
    } catch (err: any) {
      setError(err.message);
      setIsConnected(false);
      setWalletAddress(null);
      setUser(null);
      authService.clearUserProfile();
    } finally {
      setIsLoading(false);
    }
  }, [checkAuthorization]);

  const disconnectWallet = useCallback(async () => {
    await walletService.disconnectWallet();
    setIsConnected(false);
    setWalletAddress(null);
    setUser(null);
    authService.clearUserProfile();
  }, []);

  // Initialize wallet connection on mount
  useEffect(() => {
    const savedAddress = walletService.getCurrentAccount();
    const savedUser = authService.getUserProfile();

    if (savedAddress && savedUser) {
      setWalletAddress(savedAddress);
      setUser(savedUser);
      setIsConnected(true);
    }
  }, []);

  // Remove o efeito que chamava checkAuthorization automaticamente porque agora chamamos no connectWallet diretamente

  return {
    isConnected,
    walletAddress,
    user,
    isLoading,
    error,
    connectWallet,
    disconnectWallet,
    checkAuthorization,
  };
};
