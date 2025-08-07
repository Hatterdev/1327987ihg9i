import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import StakingPlans from './components/StakingPlans';
import StakeCreationModal from './components/StakeCreationModal';
import DepositInfo from './components/DepositInfo';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary';
import { StakingPlan, StakeEntry, ClaimEntry } from './types';
import { useWallet } from './hooks/useWallet';
import { useStaking } from './hooks/useStaking';
import { useDeposits } from './hooks/useDeposits';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'staking' | 'deposits'>('landing');
  const [selectedPlan, setSelectedPlan] = useState<StakingPlan | null>(null);
  const [showStakeModal, setShowStakeModal] = useState(false);
  
  const { 
    isConnected, 
    walletAddress, 
    user, 
    isLoading: walletLoading, 
    error: walletError,
    connectWallet 
  } = useWallet();

  const { 
    plans, 
    stakes, 
    isLoading: stakingLoading, 
    loadPlans, 
    loadStakes 
  } = useStaking();
  
  const { 
    depositHistory, 
    companyWallet, 
    loadDepositHistory, 
    loadCompanyWallet 
  } = useDeposits();

  // Load initial data
  useEffect(() => {
    loadPlans();
    loadCompanyWallet();
  }, [loadPlans, loadCompanyWallet]);

  // Load user data when wallet connects
  useEffect(() => {
    if (isConnected && walletAddress && user) {
      loadStakes(walletAddress);
      loadDepositHistory(walletAddress);
      setCurrentView('dashboard');
    }
  }, [isConnected, walletAddress, user, loadStakes, loadDepositHistory]);

  const handleGetStarted = () => {
    if (isConnected) {
      setCurrentView('dashboard');
    } else {
      connectWallet();
    }
  };

  const handleSelectPlan = (plan: StakingPlan) => {
    if (!isConnected || !user) {
      connectWallet();
      return;
    }
    setSelectedPlan(plan);
    setShowStakeModal(true);
  };

  const handleClaim = (stakeId: string) => {
    // Claims are processed automatically on the 10th of each month
    alert('Os claims são processados automaticamente no dia 10 de cada mês.');
  };

  const handleExport = (format: 'pdf' | 'excel') => {
    if (!user || !stakes) return;
    
    const data = {
      user: user,
      stakes: stakes,
      deposits: depositHistory?.deposits || [],
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fintyh-report-${format}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStakeSuccess = () => {
    if (walletAddress) {
      loadStakes(walletAddress);
      loadDepositHistory(walletAddress);
    }
    setShowStakeModal(false);
    setSelectedPlan(null);
  };

  if (walletLoading) {
    return <LoadingSpinner message="Conectando carteira..." />;
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main className="pb-8">
          {currentView === 'landing' && (
            <LandingPage onGetStarted={handleGetStarted} />
          )}
          
          {currentView === 'dashboard' && user && (
            <div className="container mx-auto px-6 py-8">
              <div className="mb-8 flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-[#007383] mb-2">
                    Dashboard - FINTYH Stake Vault
                  </h1>
                  <p className="text-gray-600">
                    Bem-vindo à FINTYH Stake Vault - sua plataforma exclusiva de staking FTC
                  </p>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setCurrentView('deposits')}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Ver Depósitos
                  </button>
                  <button
                    onClick={() => setCurrentView('staking')}
                    className="bg-[#007383] text-white px-4 py-2 rounded-lg hover:bg-[#005a68] transition-colors"
                  >
                    Novos Stakes
                  </button>
                </div>
              </div>
              
              {stakingLoading ? (
                <LoadingSpinner message="Carregando dados..." />
              ) : (
                <Dashboard
                  user={user}
                  stakes={stakes}
                  claims={[]} // Claims are handled automatically
                  onClaim={handleClaim}
                  onExport={handleExport}
                />
              )}
            </div>
          )}
          
          {currentView === 'staking' && user && (
            <div className="container mx-auto px-6 py-8">
              <div className="mb-8 flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-[#007383] mb-2">
                    Planos de Staking
                  </h1>
                  <p className="text-gray-600">
                    Escolha o plano ideal para seus objetivos de investimento
                  </p>
                </div>
                
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Voltar ao Dashboard
                </button>
              </div>
              
              <StakingPlans
                plans={plans}
                onSelectPlan={handleSelectPlan}
              />
            </div>
          )}
          
          {currentView === 'deposits' && user && walletAddress && (
            <div className="container mx-auto px-6 py-8">
              <div className="mb-8 flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-[#007383] mb-2">
                    Depósitos e Saldo
                  </h1>
                  <p className="text-gray-600">
                    Gerencie seus depósitos e visualize seu saldo disponível
                  </p>
                </div>
                
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Voltar ao Dashboard
                </button>
              </div>
              
              <DepositInfo walletAddress={walletAddress} />
            </div>
          )}
        </main>
        
        {/* Modals */}
        {showStakeModal && selectedPlan && walletAddress && (
          <StakeCreationModal
            plan={selectedPlan}
            walletAddress={walletAddress}
            onClose={() => {
              setShowStakeModal(false);
              setSelectedPlan(null);
            }}
            onSuccess={handleStakeSuccess}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;