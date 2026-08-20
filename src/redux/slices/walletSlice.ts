import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WalletSummary } from '@/types';

/**
 * Persisted, denormalized snapshot of the wallet balance so the Home/Wallet
 * header can paint instantly on app launch. React Query still owns the
 * canonical transaction/reward history lists and refreshes this snapshot
 * whenever wallet/summary is refetched.
 */
interface WalletState extends WalletSummary {
  lastUpdatedAt: number | null;
}

const initialState: WalletState = {
  walletBalance: 0,
  coinBalance: 0,
  todaysReward: 0,
  lastUpdatedAt: null,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    walletSummarySet: (state, action: PayloadAction<WalletSummary>) => {
      state.walletBalance = action.payload.walletBalance;
      state.coinBalance = action.payload.coinBalance;
      state.todaysReward = action.payload.todaysReward;
      state.lastUpdatedAt = Date.now();
    },
    walletCreditApplied: (state, action: PayloadAction<{ coins: number; amount?: number }>) => {
      state.coinBalance += action.payload.coins;
      if (action.payload.amount) state.walletBalance += action.payload.amount;
      state.lastUpdatedAt = Date.now();
    },
    walletCleared: () => initialState,
  },
});

export const { walletSummarySet, walletCreditApplied, walletCleared } = walletSlice.actions;
export default walletSlice.reducer;
