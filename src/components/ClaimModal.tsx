import React, { useState } from 'react';
import { X, AlertTriangle, Gift, Wallet } from 'lucide-react';
import { StakeEntry } from '../types';

interface ClaimModalProps {
  stake: StakeEntry;
  onClaim: () => void;
  onClose: () => void;
}

const ClaimModal: React.FC<ClaimModalProps> = ({ stake, onClaim, onClose }) => {
  const [gasAccepted, setGasAccepted] = useState(false);
  const [processing, setProcessing] = useState(false);

  const pendingReward = stake.totalReward - stake.claimedRewards;
  const estimatedGas = 0.001; // Example gas fee

  const handleClaim = async () => {
    setProcessing(true);
    // Simulate claim process
    await new Promise(resolve => setTimeout(resolve, 2000));
    onClaim();
    setProcessing(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#007383] flex items-center">
            <Gift className="h-6 w-6 mr-2" />
            FINTYH Stake Vault - Resgatar Rendimentos
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-[#007383]/10 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#007383] font-medium">Valor a Resgatar:</span>
              <span className="text-xl font-bold text-[#007383]">
                {pendingReward.toLocaleString()} {stake.rewardCurrency}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Plano:</span>
              <span className="font-medium">{stake.plan.name}</span>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-800 mb-1">Taxa de Gas</h4>
                <p className="text-amber-700 text-sm mb-2">
                  O resgate requer o pagamento de taxa de gas de aproximadamente {estimatedGas} {stake.rewardCurrency}
                </p>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={gasAccepted}
                    onChange={(e) => setGasAccepted(e.target.checked)}
                    className="rounded text-[#007383] focus:ring-[#007383]"
                  />
                  <span className="text-sm">Aceito pagar a taxa de gas</span>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <div className="flex items-start space-x-3">
              <Wallet className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-blue-800 mb-1">Segurança</h4>
                <p className="text-blue-700 text-sm">
                  O valor será enviado diretamente para sua carteira conectada. 
                  Confirme se o endereço está correto.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex space-x-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleClaim}
            disabled={!gasAccepted || processing}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              gasAccepted && !processing
                ? 'bg-[#007383] text-white hover:bg-[#005a68]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {processing ? 'Processando...' : 'Confirmar Resgate'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClaimModal;