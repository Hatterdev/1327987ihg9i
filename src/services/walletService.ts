import Web3 from 'web3';

declare global {
  interface Window {
    ethereum?: any;
  }
}

class WalletService {
  private web3: Web3 | null = null;
  private currentAccount: string | null = null;

  async connectWallet(): Promise<string> {
    if (!window.ethereum) {
      throw new Error('MetaMask não está instalado. Por favor, instale o MetaMask para continuar.');
    }

    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('Nenhuma conta encontrada. Por favor, desbloqueie sua carteira.');
      }

      this.web3 = new Web3(window.ethereum);
      this.currentAccount = accounts[0];

      // Store in localStorage
      localStorage.setItem('walletAddress', this.currentAccount);

      // Listen for account changes
      window.ethereum.on('accountsChanged', this.handleAccountsChanged.bind(this));
      window.ethereum.on('chainChanged', this.handleChainChanged.bind(this));

      return this.currentAccount;
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      throw new Error(error.message || 'Erro ao conectar carteira');
    }
  }

  async disconnectWallet(): Promise<void> {
    this.currentAccount = null;
    this.web3 = null;
    localStorage.removeItem('walletAddress');
    localStorage.removeItem('userProfile');
  }

  async getBalance(address: string): Promise<string> {
    if (!this.web3) {
      throw new Error('Carteira não conectada');
    }

    try {
      const balance = await this.web3.eth.getBalance(address);
      return this.web3.utils.fromWei(balance, 'ether');
    } catch (error) {
      console.error('Error getting balance:', error);
      throw new Error('Erro ao obter saldo da carteira');
    }
  }

  async signMessage(message: string): Promise<string> {
    if (!this.web3 || !this.currentAccount) {
      throw new Error('Carteira não conectada');
    }

    try {
      const signature = await this.web3.eth.personal.sign(message, this.currentAccount, '');
      return signature;
    } catch (error) {
      console.error('Error signing message:', error);
      throw new Error('Erro ao assinar mensagem');
    }
  }

  getCurrentAccount(): string | null {
    return this.currentAccount || localStorage.getItem('walletAddress');
  }

  isConnected(): boolean {
    return !!this.getCurrentAccount();
  }

  private handleAccountsChanged(accounts: string[]): void {
    if (accounts.length === 0) {
      this.disconnectWallet();
      window.location.reload();
    } else if (accounts[0] !== this.currentAccount) {
      this.currentAccount = accounts[0];
      localStorage.setItem('walletAddress', this.currentAccount);
      window.location.reload();
    }
  }

  private handleChainChanged(): void {
    window.location.reload();
  }

  async checkNetwork(): Promise<boolean> {
    if (!this.web3) return false;

    try {
      const chainId = await this.web3.eth.getChainId();
      // Check if we're on the correct network (mainnet = 1)
      return chainId === 1;
    } catch (error) {
      console.error('Error checking network:', error);
      return false;
    }
  }
}

export const walletService = new WalletService();