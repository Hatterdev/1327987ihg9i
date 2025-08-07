import React, { useState } from 'react';
import { 
  Wallet, 
  TrendingUp, 
  Clock, 
  Download, 
  Calendar,
  Eye,
  EyeOff,
  Shield
} from 'lucide-react';
import { StakeEntry, ClaimEntry, User } from '../types';
import StakeCard from './StakeCard';
import ClaimModal from './ClaimModal';

interface DashboardProps {
  user: User;
  stakes: StakeEntry[];
  claims: ClaimEntry[];
  onClaim: (stakeId: string) => void;
  onExport: (format: 'pdf' | 'excel') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  stakes, 
  claims, 
  onClaim, 
  onExport 
}) => {
  const [showBalances, setShowBalances] = useState(true);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [selectedStake, setSelectedStake] = useState<StakeEntry | null>(null);

  const totalPendingRewards = stakes.reduce((sum, stake) => {
    return sum + (stake.totalReward - stake.claimedRewards);
  }, 0);

  const nextClaimDate = new Date();
  nextClaimDate.setDate(10);
  if (nextClaimDate < new Date()) {
    nextClaimDate.setMonth(nextClaimDate.getMonth() + 1);
  }

  const handleClaimClick = (stake: StakeEntry) => {
    setSelectedStake(stake);
    setShowClaimModal(true);
  };

  const handleClaim = () => {
    if (selectedStake) {
      onClaim(selectedStake.id);
      setShowClaimModal(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-[#007383] to-[#005a68] p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Total Investido</p>
              <p className="text-2xl font-bold">
                {showBalances 
                  ? `${(user.totalStaked ?? 0).toLocaleString()} FTC`
                  : '••••••'}
              </p>
            </div>
            <Wallet className="h-8 w-8 text-white/80" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Total Ganho</p>
              <p className="text-2xl font-bold">
                {showBalances 
                  ? `${(user.totalRewards ?? 0).toLocaleString()} ${user.currentRewardCurrency ?? ''}`
                  : '••••••'}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-white/80" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Pendente Claim</p>
              <p className="text-2xl font-bold">
                {showBalances 
                  ? `${(totalPendingRewards ?? 0).toLocaleString()} ${user.currentRewardCurrency ?? ''}`
                  : '••••••'}
              </p>
            </div>
            <Clock className="h-8 w-8 text-white/80" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Próximo Claim</p>
              <p className="text-lg font-bold">
                {nextClaimDate.toLocaleDateString('pt-BR')}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-white/80" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setShowBalances(!showBalances)}
          className="flex items-center space-x-2 text-[#007383] hover:text-[#005a68] transition-colors"
        >
          {showBalances ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          <span>{showBalances ? 'Ocultar' : 'Mostrar'} Valores</span>
        </button>
        
        <div className="flex space-x-3">
          <button
            onClick={() => onExport('pdf')}
            className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>PDF</span>
          </button>
          <button
            onClick={() => onExport('excel')}
            className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Excel</span>
          </button>
        </div>
      </div>

      {/* Stakes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {stakes.map((stake) => (
          <StakeCard
            key={stake.id}
            stake={stake}
            showBalances={showBalances}
            onClaim={handleClaimClick}
          />
        ))}
      </div>

      {/* Security Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <Shield className="h-6 w-6 text-amber-600 mt-1" />
          <div>
            <h4 className="font-semibold text-amber-800 mb-2">Segurança e Privacidade</h4>
            <p className="text-amber-700 text-sm">
              A FINTYH Stake Vault opera 100% off-chain, sem contratos inteligentes públicos. 
              Claims são processados manualmente no dia 10 de cada mês. 
              Apenas 70 carteiras selecionadas têm acesso a esta plataforma exclusiva. 
              As recompensas são pagas em FINTYH Coin (FTC).
            </p>
          </div>
        </div>
      </div>

      {/* Claim Modal */}
      {showClaimModal && selectedStake && (
        <ClaimModal
          stake={selectedStake}
          onClaim={handleClaim}
          onClose={() => setShowClaimModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
