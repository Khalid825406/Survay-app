import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { leaderboardApi } from '@services/api';
import { LeaderboardPeriod } from '@/types';

export function useLeaderboard(period: LeaderboardPeriod) {
  return useQuery({
    queryKey: queryKeys.leaderboard(period),
    queryFn: () => leaderboardApi.list(period),
  });
}
