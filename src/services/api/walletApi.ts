import { apiClient } from './client';
import { endpoints } from './endpoints';
import { PaginatedResponse, WalletSummary, WalletTransaction } from '@/types';

export interface PageParams {
  page?: number;
  pageSize?: number;
}

export const walletApi = {
  getSummary: (): Promise<WalletSummary> =>
    apiClient.get<WalletSummary>(endpoints.wallet.summary).then(res => res.data),

  getTransactions: (params: PageParams = {}): Promise<PaginatedResponse<WalletTransaction>> =>
    apiClient
      .get<PaginatedResponse<WalletTransaction>>(endpoints.wallet.transactions, { params })
      .then(res => res.data),
};
