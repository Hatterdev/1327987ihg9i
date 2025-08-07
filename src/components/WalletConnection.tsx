import React from 'react';
import { Wallet, AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { useWallet } from '../hooks/useWallet';

const WalletConnection: React.FC = () => {
  const { 
    isConnected, 
    walletAddress, 
    user, 
    isLoading, 
    error, 
    connectWallet, 
    disconnectWallet 
  } = useWallet();

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Conectando...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-lg">
        <AlertCircle className="h-4 w-4" />
        <span className="text-sm">{error}</span>
        <button
          onClick={connectWallet}
          className="ml-2 text-red-800 hover:text-red-900 underline text-sm"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (isConnected && user) {
    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-3 py-1 rounded-full">
          <CheckCircle className="h-4 w-4" />
          <span className="text-sm">Autorizado</span>
        </div>
        
        <div className="bg-white/10 px-4 py-2 rounded-lg">
          <p className="text-white text-sm font-medium">{user.name}</p>
          <p className="text-white/80 text-xs">
            {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
          </p>
        </div>
        
        <button
          onClick={disconnectWallet}
          className="text-white/80 hover:text-white text-sm underline"
        >
          Desconectar
        </button>
      </div>
    );
  }

  if (isConnected && !user && isLoading) {
    return (
      <div className="flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-lg">
        <AlertCircle className="h-4 w-4" />
        <span className="text-sm">Carteira não autorizada</span>
        <button
          onClick={disconnectWallet}
          className="ml-2 text-red-800 hover:text-red-900 underline text-sm"
        >
          Desconectar
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={connectWallet}
      className="bg-white text-[#007383] px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2"
    >
      <Wallet className="h-4 w-4" />
      <span>Conectar Carteira</span>
    </button>
  );
};

export default WalletConnection;