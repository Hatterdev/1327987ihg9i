import React, { useState } from 'react';
import { X, AlertTriangle, Calculator, Wallet } from 'lucide-react';
import { StakingPlan } from '../types';
import { useStaking } from '../hooks/useStaking';
import { useDeposits } from '../hooks/useDeposits';

interface StakeCreationModalProps {
  plan: StakingPlan;
  walletAddress: string;
  onClose: () => void;
  onSuccess: () => void;
}

const StakeCreationModal: React.FC<StakeCreationModalProps> = ({ 
  plan, 
  walletAddress, 
  onClose, 
  onSuccess 
}) => {
  const [amount, setAmount] = useState<string>('');
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { createStake } = useStaking();
  const { depositHistory, loadDepositHistory } = useDeposits();

  React.useEffect(() => {
    loadDepositHistory(walletAddress);
  }, [walletAddress, loadDepositHistory]);

  const numericAmount = parseFloat(amount) || 0;
  const monthlyReward = numericAmount * (plan.monthlyRate || 0);
  const totalReward = monthlyReward * plan.durationMonths;
  const availableBalance = depositHistory?.totalBalance || 0;

  const isValidAmount = numericAmount >= plan.minAmount && 
                       numericAmount <= plan.maxAmount && 
                       numericAmount <= availableBalance;

  const handleCreateStake = async () => {
    if (!isValidAmount) return;

    setIsCreating(true);
    setError(null);

    try {
      await createStake(walletAddress, plan.id, numericAmount);
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsCreating(false);
    }
  };

  const getMonthlyRate = () => {
    switch (plan.id) {
      case 'stake-rocket': return 0.005; // 0.5%
      case 'stake-vault': return 0.008; // 0.8%
      case 'stake-multiverse': return 0.012; // 1.2%
      default: return 0;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#007383] flex items-center">
            <Calculator className="h-6 w-6 mr-2" />
            Criar Stake - {plan.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Plan Info */}
          <div className="bg-[#007383]/10 p-4 rounded-lg">
            <h3 className="font-semibold text-[#007383] mb-2">{plan.name}</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Duração:</span>
                <span className="font-medium ml-2">{plan.duration}</span>
              </div>
              <div>
                <span className="text-gray-600">APY:</span>
                <span className="font-medium ml-2">{plan.rewards}</span>
              </div>
              <div>
                <span className="text-gray-600">Taxa Mensal:</span>
                <span className="font-medium ml-2">{(getMonthlyRate() * 100).toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-gray-600">Min/Max:</span>
                <span className="font-medium ml-2">
                  {plan.minAmount.toLocaleString()} - {plan.maxAmount.toLocaleString()} FTC
                </span>
              </div>
            </div>
          </div>

          {/* Available Balance */}
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Wallet className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-800">Saldo Disponível:</span>
              <span className="font-bold text-blue-800">
                {availableBalance.toLocaleString()} FTC
              </span>
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Valor do Stake (FTC)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min={plan.minAmount}
              max={Math.min(plan.maxAmount, availableBalance)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#007383] focus:border-[#007383]"
              placeholder={`Mínimo: ${plan.minAmount.toLocaleString()} FTC`}
            />
            {numericAmount > 0 && (
              <div className="mt-2 text-sm">
                {numericAmount < plan.minAmount && (
                  <p className="text-red-600">Valor mínimo: {plan.minAmount.toLocaleString()} FTC</p>
                )}
                {numericAmount > plan.maxAmount && (
                  <p className="text-red-600">Valor máximo: {plan.maxAmount.toLocaleString()} FTC</p>
                )}
                {numericAmount > availableBalance && (
                  <p className="text-red-600">Saldo insuficiente</p>
                )}
              </div>
            )}
          </div>

          {/* Calculations */}
          {numericAmount > 0 && isValidAmount && (
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Projeção de Rendimentos</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-green-700">Rendimento Mensal:</span>
                  <span className="font-medium text-green-800">
                    {monthlyReward.toLocaleString()} FTC
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-700">Rendimento Total:</span>
                  <span className="font-medium text-green-800">
                    {totalReward.toLocaleString()} FTC
                  </span>
                </div>
                <div className="flex justify-between border-t border-green-200 pt-1">
                  <span className="text-green-700 font-medium">Total Final:</span>
                  <span className="font-bold text-green-800">
                    {(numericAmount + totalReward).toLocaleString()} FTC
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Warning */}
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-800 mb-1">Importante</h4>
                <p className="text-amber-700 text-sm">
                  O valor será travado pelo período do plano. Os rendimentos são pagos 
                  mensalmente no dia 10 de cada mês. Esta operação não pode ser desfeita.
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}
        </div>

        <div className="flex space-x-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleCreateStake}
            disabled={!isValidAmount || isCreating}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              isValidAmount && !isCreating
                ? 'bg-[#007383] text-white hover:bg-[#005a68]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isCreating ? 'Criando...' : 'Criar Stake'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StakeCreationModal;