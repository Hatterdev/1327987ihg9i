export interface StakingPlan {
  id: string;
  name: string;
  duration: string;
  durationMonths: number;
  rewards: string;
  description: string;
  minAmount: number;
  maxAmount: number;
}

export interface StakeEntry {
  id: string;
  walletAddress: string;
  amount: number;
  currency: 'FTC';
  rewardCurrency: 'FTC';
  plan: StakingPlan;
  startDate: Date | string;
  endDate: Date | string;
  monthlyReward: number;
  totalReward: number;
  status: 'active' | 'completed' | 'claimed';
  claimedRewards: number;
  paymentHistory?: Array<{
    date: string;
    amount: number;
    success: boolean;
    txHash?: string;
    error?: string;
  }>;
}

export interface ClaimEntry {
  id: string;
  stakeId: string;
  amount: number;
  currency: 'FTC';
  claimDate: Date;
  txHash?: string;
  status: 'pending' | 'completed' | 'failed';
}

// User interface moved to authService.ts