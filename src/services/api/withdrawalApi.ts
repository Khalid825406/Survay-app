import { apiClient } from './client';
import { endpoints } from './endpoints';
import { CreateWithdrawalRequest, PaginatedResponse, WithdrawalRequest } from '@/types';
import { PageParams } from './walletApi';

export const withdrawalApi = {
  create: (payload: CreateWithdrawalRequest): Promise<WithdrawalRequest> =>
    apiClient.post<WithdrawalRequest>(endpoints.withdrawal.create, payload).then(res => res.data),

  list: (params: PageParams = {}): Promise<PaginatedResponse<WithdrawalRequest>> =>
    apiClient
      .get<PaginatedResponse<WithdrawalRequest>>(endpoints.withdrawal.list, { params })
      .then(res => res.data),
};
