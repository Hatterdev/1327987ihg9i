import React from 'react';
import { Clock, TrendingUp, Star, Shield } from 'lucide-react';
import { StakingPlan } from '../types';

interface StakingPlansProps {
  plans: StakingPlan[];
  onSelectPlan: (plan: StakingPlan) => void;
}

const StakingPlans: React.FC<StakingPlansProps> = ({ plans, onSelectPlan }) => {
  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'stake-rocket':
        return <Clock className="h-6 w-6" />;
      case 'stake-vault':
        return <TrendingUp className="h-6 w-6" />;
      case 'stake-multiverse':
        return <Star className="h-6 w-6" />;
      default:
        return <Shield className="h-6 w-6" />;
    }
  };

  const getPlanColor = (planId: string) => {
    switch (planId) {
      case 'stake-rocket':
        return 'from-blue-50 to-blue-100 border-blue-200';
      case 'stake-vault':
        return 'from-purple-50 to-purple-100 border-purple-200';
      case 'stake-multiverse':
        return 'from-amber-50 to-amber-100 border-amber-200';
      default:
        return 'from-gray-50 to-gray-100 border-gray-200';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {plans.map((plan) => (
        <div
          key={plan.id}
          className={`bg-gradient-to-br ${getPlanColor(plan.id)} border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group`}
          onClick={() => onSelectPlan(plan)}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="text-[#007383] group-hover:scale-110 transition-transform">
              {getPlanIcon(plan.id)}
            </div>
            <div className="bg-[#007383] text-white px-3 py-1 rounded-full text-sm font-medium">
              {plan.rewards}
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-[#007383] mb-2">{plan.name}</h3>
          <p className="text-[#007383]/80 text-sm mb-4">{plan.description}</p>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#007383]/70">Duração:</span>
              <span className="font-medium text-[#007383]">{plan.duration}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#007383]/70">Min/Max:</span>
              <span className="font-medium text-[#007383]">
                {plan.minAmount.toLocaleString()} - {plan.maxAmount.toLocaleString()} FTC
              </span>
            </div>
          </div>
          
          <button className="w-full mt-4 bg-[#007383] text-white py-2 rounded-lg hover:bg-[#005a68] transition-colors font-medium">
            Escolher Plano
          </button>
        </div>
      ))}
    </div>
  );
};

export default StakingPlans;