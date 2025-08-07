import React, { useEffect } from 'react';
import { Copy, ExternalLink, Wallet, Clock } from 'lucide-react';
import { useDeposits } from '../hooks/useDeposits';

interface DepositInfoProps {
  walletAddress: string;
}

const DepositInfo: React.FC<DepositInfoProps> = ({ walletAddress }) => {
  const { 
    depositHistory, 
    companyWallet, 
    isLoading, 
    error, 
    loadDepositHistory, 
    loadCompanyWallet 
  } = useDeposits();

  useEffect(() => {
    loadCompanyWallet();
    loadDepositHistory(walletAddress);
  }, [walletAddress, loadCompanyWallet, loadDepositHistory]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Company Wallet Info */}
      <div className="bg-gradient-to-r from-[#007383] to-[#005a68] text-white rounded-xl p-6">
        <div className="flex items-center mb-4">
          <Wallet className="h-6 w-6 mr-2" />
          <h3 className="text-xl font-bold">Endereço para Depósitos</h3>
        </div>
        
        {companyWallet && (
          <div className="bg-white/10 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <code className="text-white font-mono text-sm break-all">
                {companyWallet}
              </code>
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => copyToClipboard(companyWallet)}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
                  title="Copiar endereço"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <a
                  href={`https://etherscan.io/address/${companyWallet}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
                  title="Ver no Etherscan"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        )}
        
        <p className="text-white/80 text-sm mt-3">
          Envie seus tokens FTC para este endereço. Os depósitos são processados automaticamente.
        </p>
      </div>

      {/* Balance Info */}
      {depositHistory && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-[#007383]">Saldo Disponível</h3>
            <div className="text-right">
              <p className="text-2xl font-bold text-[#007383]">
                {depositHistory.totalBalance.toLocaleString()} {depositHistory.currency}
              </p>
              <p className="text-sm text-gray-600">Disponível para stake</p>
            </div>
          </div>
        </div>
      )}

      {/* Deposit History */}
      {depositHistory && depositHistory.deposits.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-[#007383] mb-4">Histórico de Depósitos</h3>
          
          <div className="space-y-3">
            {depositHistory.deposits.slice(0, 5).map((deposit) => (
              <div key={deposit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {deposit.amount.toLocaleString()} {deposit.currency}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(deposit.timestamp).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    deposit.status === 'confirmed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {deposit.status}
                  </span>
                  
                  <a
                    href={`https://etherscan.io/tx/${deposit.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#007383] hover:text-[#005a68]"
                    title="Ver transação"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          {depositHistory.deposits.length > 5 && (
            <p className="text-center text-gray-600 text-sm mt-4">
              Mostrando os 5 depósitos mais recentes
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default DepositInfo;