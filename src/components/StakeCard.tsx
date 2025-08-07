import React from 'react';
import { Calendar, TrendingUp, Clock, Gift } from 'lucide-react';
import { StakeEntry } from '../types';

interface StakeCardProps {
  stake: StakeEntry;
  showBalances: boolean;
  onClaim: (stake: StakeEntry) => void;
}

const StakeCard: React.FC<StakeCardProps> = ({ stake, showBalances, onClaim }) => {
  const progress = ((stake.claimedRewards / stake.totalReward) * 100) || 0;
  const pendingReward = stake.totalReward - stake.claimedRewards;
  const isClaimable = pendingReward > 0 && new Date().getDate() >= 10;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-[#007383]/10 p-2 rounded-lg">
            <TrendingUp className="h-6 w-6 text-[#007383]" />
          </div>
          <div>
            <h3 className="font-bold text-[#007383]">{stake.plan.name}</h3>
            <p className="text-sm text-gray-600">Stake: {stake.currency} → Reward: BTC</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Valor Investido</p>
          <p className="font-bold text-[#007383]">
            {showBalances ? `${stake.amount.toLocaleString()} ${stake.currency}` : '••••••'}
          </p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Rendimento Total:</span>
          <span className="font-medium text-[#007383]">
            {showBalances ? `${stake.totalReward.toLocaleString()} ${stake.rewardCurrency}` : '••••••'}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Já Resgatado:</span>
          <span className="font-medium text-green-600">
            {showBalances ? `${stake.claimedRewards.toLocaleString()} ${stake.rewardCurrency}` : '••••••'}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Pendente:</span>
          <span className="font-medium text-blue-600">
            {showBalances ? `${pendingReward.toLocaleString()} ${stake.rewardCurrency}` : '••••••'}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Progresso</span>
          <span className="text-[#007383]">{progress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-[#007383] to-[#005a68] h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-gray-600 flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            Início
          </p>
          <p className="font-medium">{stake.startDate.toLocaleDateString('pt-BR')}</p>
        </div>
        <div>
          <p className="text-gray-600 flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            Fim
          </p>
          <p className="font-medium">{stake.endDate.toLocaleDateString('pt-BR')}</p>
        </div>
      </div>

      {/* Claim Button */}
      <button
        onClick={() => onClaim(stake)}
        disabled={!isClaimable}
        className={`w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
          isClaimable
            ? 'bg-[#007383] text-white hover:bg-[#005a68]'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        <Gift className="h-5 w-5" />
        <span>
          {isClaimable ? 'Resgatar Rendimentos' : 'Aguardar Dia 10'}
        </span>
      </button>
    </div>
  );
};

export default StakeCard;