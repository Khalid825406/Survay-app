export type LeaderboardPeriod = 'weekly' | 'monthly' | 'allTime';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatarUrl: string | null;
  coinsEarned: number;
  isCurrentUser?: boolean;
}
