import { apiClient } from './client';
import { endpoints } from './endpoints';
import { PaginatedResponse, RewardHistoryItem } from '@/types';
import { PageParams } from './walletApi';

export const rewardApi = {
  getHistory: (params: PageParams = {}): Promise<PaginatedResponse<RewardHistoryItem>> =>
    apiClient
      .get<PaginatedResponse<RewardHistoryItem>>(endpoints.reward.history, { params })
      .then(res => res.data),
};
