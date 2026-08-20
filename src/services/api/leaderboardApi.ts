import { apiClient } from './client';
import { endpoints } from './endpoints';
import { LeaderboardEntry, LeaderboardPeriod } from '@/types';

export const leaderboardApi = {
  list: (period: LeaderboardPeriod): Promise<LeaderboardEntry[]> =>
    apiClient
      .get<LeaderboardEntry[]>(endpoints.leaderboard.list, { params: { period } })
      .then(res => res.data),
};
