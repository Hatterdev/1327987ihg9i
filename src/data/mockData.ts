import { StakingPlan, StakeEntry, ClaimEntry, User } from '../types';

export const stakingPlans: StakingPlan[] = [
  {
    id: 'stake-rocket',
    name: 'Stake Rocket',
    duration: '12 meses',
    durationMonths: 12,
    rewards: '6% APY',
    description: 'Seu primeiro passo para decolar. Entrada rápida, retorno seguro.',
    minAmount: 200000,
    maxAmount: 500000,
  },
  {
    id: 'stake-vault',
    name: 'Stake Vault',
    duration: '36 meses',
    durationMonths: 36,
    rewards: '9,6% APY',
    description: 'Trave seus tokens com inteligência. Proteção + crescimento.',
    minAmount: 200000,
    maxAmount: 500000,
  },
  {
    id: 'stake-multiverse',
    name: 'Stake Multiverse',
    duration: '60 meses',
    durationMonths: 60,
    rewards: '14,4% APY',
    description: 'Para os visionários do longo prazo. Um universo de recompensas.',
    minAmount: 200000,
    maxAmount: 500000,
  },
];

export const mockUser: User = {
  walletAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
  isWhitelisted: true,
  joinDate: new Date('2024-01-15'),
  totalStaked: 450000,
  totalRewards: 15000,
  activeStakes: 2,
  currentRewardCurrency: 'FTC',
};

export const mockStakes: StakeEntry[] = [
  {
    id: 'stake-1',
    walletAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    amount: 250000,
    currency: 'FTC',
    rewardCurrency: 'FTC',
    plan: stakingPlans[0],
    startDate: new Date('2024-01-15'),
    endDate: new Date('2025-01-15'),
    monthlyReward: 1250,
    totalReward: 15000,
    status: 'active',
    claimedRewards: 8750,
  },
  {
    id: 'stake-2',
    walletAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    amount: 200000,
    currency: 'FTC',
    rewardCurrency: 'FTC',
    plan: stakingPlans[1],
    startDate: new Date('2024-02-10'),
    endDate: new Date('2027-02-10'),
    monthlyReward: 3333,
    totalReward: 120000,
    status: 'active',
    claimedRewards: 23333,
  },
];

export const mockClaims: ClaimEntry[] = [
  {
    id: 'claim-1',
    stakeId: 'stake-1',
    amount: 1250,
    currency: 'FTC',
    claimDate: new Date('2024-12-10'),
    status: 'completed',
    txHash: '1234567890abcdef',
  },
  {
    id: 'claim-2',
    stakeId: 'stake-2',
    amount: 3333,
    currency: 'FTC',
    claimDate: new Date('2024-12-10'),
    status: 'pending',
  },
];