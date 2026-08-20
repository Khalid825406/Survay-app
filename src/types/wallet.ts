export type TransactionType = 'reward' | 'withdrawal' | 'bonus' | 'adjustment';
export type TransactionStatus = 'pending' | 'completed' | 'failed';

export interface WalletSummary {
  walletBalance: number;
  coinBalance: number;
  todaysReward: number;
}

export interface WalletTransaction {
  id: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  coins: number;
  description: string;
  createdAt: string;
}

export interface RewardHistoryItem {
  id: string;
  sourceType: 'survey' | 'video_ad' | 'bonus' | 'app_install';
  sourceId: string;
  title: string;
  coinsEarned: number;
  createdAt: string;
}

export type WithdrawalStatus = 'pending' | 'approved' | 'rejected';

export interface WithdrawalRequest {
  id: string;
  upiId: string;
  amount: number;
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt: string | null;
  rejectionReason?: string;
}

export interface CreateWithdrawalRequest {
  upiId: string;
  amount: number;
}
