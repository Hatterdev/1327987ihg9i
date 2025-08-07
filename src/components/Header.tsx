import React, { useState } from 'react';
import { Shield, Lock, TrendingUp } from 'lucide-react';
import WalletConnection from './WalletConnection';
import { useWallet } from '../hooks/useWallet';

const Header: React.FC = () => {
  const { user } = useWallet();
  
  return (
    <header className="bg-gradient-to-r from-[#007383] to-[#005a68] shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/10 p-2 rounded-lg relative">
              <Shield className="h-8 w-8 text-white" />
              <img 
                src="/logo.png" 
                alt="FINTYH Logo" 
                className="absolute inset-1 w-6 h-6 object-contain"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">FINTYH Stake Vault</h1>
              <p className="text-white/80 text-sm">Exclusive FTC Staking Platform</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
              <Lock className="h-4 w-4 text-white" />
              <span className="text-white text-sm">70 Carteiras Exclusivas</span>
            </div>

            <WalletConnection />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
