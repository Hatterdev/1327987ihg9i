import React from 'react';
import { 
  Shield, 
  Lock, 
  TrendingUp, 
  Calendar, 
  Users, 
  FileText,
  Star,
  Clock
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#007383] to-[#005a68] text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <div className="relative inline-block mb-4">
                <Shield className="h-16 w-16 text-white/90" />
                <img 
                  src="/logo.png" 
                  alt="FINTYH Logo" 
                  className="absolute inset-2 w-12 h-12 object-contain"
                />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                FINTYH Stake Vault
              </h1>
              <p className="text-xl md:text-2xl text-white/90">
                Plataforma Exclusiva de Staking FTC
              </p>
            </div>
            
            <div className="flex justify-center space-x-8 mb-8">
              <div className="flex items-center space-x-2">
                <Lock className="h-5 w-5" />
                <span>100% Off-Chain</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>70 Carteiras Exclusivas</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Máxima Segurança</span>
              </div>
            </div>
            
            <button
              onClick={onGetStarted}
              className="bg-white text-[#007383] px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Acessar Plataforma
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#007383] mb-4">
            Por que Escolher a FINTYH Stake Vault?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nossa plataforma oferece uma experiência de staking exclusiva e segura, 
            com foco total em privacidade e rendimentos otimizados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-[#007383]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-[#007383]" />
            </div>
            <h3 className="text-xl font-semibold text-[#007383] mb-2">
              Operação Off-Chain
            </h3>
            <p className="text-gray-600 text-sm">
              Sem contratos inteligentes públicos. Total privacidade e segurança 
              com operação 100% off-chain.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-[#007383]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-[#007383]" />
            </div>
            <h3 className="text-xl font-semibold text-[#007383] mb-2">
              Acesso Exclusivo
            </h3>
            <p className="text-gray-600 text-sm">
              Apenas 70 carteiras selecionadas têm acesso a esta plataforma 
              exclusiva de staking.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-[#007383]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Calendar className="h-6 w-6 text-[#007383]" />
            </div>
            <h3 className="text-xl font-semibold text-[#007383] mb-2">
              Claims Mensais
            </h3>
            <p className="text-gray-600 text-sm">
              Recompensas liberadas no dia 10 de cada mês com sistema de 
              claim manual e controle total.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-[#007383]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-[#007383]" />
            </div>
            <h3 className="text-xl font-semibold text-[#007383] mb-2">
              Rendimentos Otimizados
            </h3>
            <p className="text-gray-600 text-sm">
              Planos de 1, 3 e 5 anos com rendimentos progressivos em 
              FINTYH Coin (FTC).
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-[#007383]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FileText className="h-6 w-6 text-[#007383]" />
            </div>
            <h3 className="text-xl font-semibold text-[#007383] mb-2">
              Relatórios Completos
            </h3>
            <p className="text-gray-600 text-sm">
              Exportação de relatórios detalhados em PDF e Excel com 
              histórico completo de transações.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-[#007383]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-[#007383]" />
            </div>
            <h3 className="text-xl font-semibold text-[#007383] mb-2">
              Máxima Segurança
            </h3>
            <p className="text-gray-600 text-sm">
              Sistema fechado com whitelist, sem exposição pública e 
              controle descentralizado.
            </p>
          </div>
        </div>
      </div>

      {/* Plans Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#007383] mb-4">
              Planos de Staking
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Escolha o plano que melhor se adapta aos seus objetivos de investimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-center">
                <Clock className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#007383] mb-2">Stake Rocket</h3>
                <p className="text-gray-600 text-sm mb-2">Seu primeiro passo para decolar.</p>
                <p className="text-gray-600 text-sm mb-4">Entrada rápida, retorno seguro.</p>
                <p className="text-4xl font-bold text-[#007383] mb-4">6%</p>
                <p className="text-gray-600 mb-6">APY</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Duração: 12 meses</li>
                  <li>• Rendimento Mensal: 0,5%</li>
                  <li>• Saque de Rendimentos Mensal</li>
                  <li>• Depósito Mínimo: 200.000 FTC</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border-2 border-[#007383]">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#007383] mb-2">Stake Vault</h3>
                <p className="text-gray-600 text-sm mb-2">Trave seus tokens com inteligência.</p>
                <p className="text-gray-600 text-sm mb-4">Proteção + crescimento.</p>
                <p className="text-4xl font-bold text-[#007383] mb-4">9,6%</p>
                <p className="text-gray-600 mb-6">APY</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Duração: 36 meses</li>
                  <li>• Rendimento Mensal: 0,8%</li>
                  <li>• Saque de Rendimentos Mensal</li>
                  <li>• Depósito Mínimo: 200.000 FTC</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-center">
                <Star className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#007383] mb-2">Stake Multiverse</h3>
                <p className="text-gray-600 text-sm mb-2">Para os visionários do longo prazo.</p>
                <p className="text-gray-600 text-sm mb-4">Um universo de recompensas.</p>
                <p className="text-4xl font-bold text-[#007383] mb-4">14,4%</p>
                <p className="text-gray-600 mb-6">APY</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Duração: 60 meses</li>
                  <li>• Rendimento Mensal: 1,2%</li>
                  <li>• Saque de Rendimentos Mensal</li>
                  <li>• Depósito Mínimo: 200.000 FTC</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#007383] to-[#005a68] text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para Começar?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se ao grupo exclusivo de investidores que já descobriram 
            a segurança e rentabilidade da FINTYH Stake Vault.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-[#007383] px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Conectar Carteira
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;