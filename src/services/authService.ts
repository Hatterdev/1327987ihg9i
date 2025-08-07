import api from './api';

export interface User {
  name: string;
  walletAddress: string;
  joinDate: string;
  status: string;
  totalStaked?: number;
  totalRewards?: number;
  activeStakes?: number;
  currentRewardCurrency?: string;
}

export interface AuthResponse {
  authorized: boolean;
  user: User | null;  // Pode ser null se não autorizado
}

export interface ProfileResponse {
  user: User;
  stakes: any[];
}

class AuthService {
  private mapWalletField(user: any): User {
    // Mapeia wallet para walletAddress e mantém as outras propriedades
    return {
      ...user,
      walletAddress: user.wallet || user.walletAddress || '',
      // Remove o campo wallet para evitar confusão, se quiser:
      // ...delete user.wallet (não dá para deletar aqui direto, só omitindo)
      name: user.name || '',
      joinDate: user.joinDate || '',
      status: user.status || '',
      totalStaked: user.totalStaked,
      totalRewards: user.totalRewards,
      activeStakes: user.activeStakes,
      currentRewardCurrency: user.currentRewardCurrency,
    };
  }

  async checkWallet(walletAddress: string): Promise<AuthResponse> {
    try {
      const response = await api.post('/api/auth/check-wallet', {
        walletAddress,
      });

      const data = response.data;

      if (data.user) {
        data.user = this.mapWalletField(data.user);
      }

      return data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao verificar carteira');
    }
  }

  async getUserProfile(walletAddress: string): Promise<ProfileResponse> {
    try {
      const response = await api.get(`/api/auth/profile/${walletAddress}`);

      const data = response.data;

      if (data.user) {
        data.user = this.mapWalletField(data.user);
      }

      return data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao obter perfil do usuário');
    }
  }

  saveUserProfile(user: User): void {
    localStorage.setItem('userProfile', JSON.stringify(user));
  }

  getSavedUserProfile(): User | null {
    const profile = localStorage.getItem('userProfile');
    return profile ? JSON.parse(profile) : null;
  }

  clearUserProfile(): void {
    localStorage.removeItem('userProfile');
  }
}

export const authService = new AuthService();
