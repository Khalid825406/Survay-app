import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AdProvider } from '@config/env';

export type AdSource = 'third_party' | 'custom' | null;
export type AdSessionStatus = 'idle' | 'loading' | 'playing' | 'rewarded' | 'no_fill' | 'error';

interface AdvertisementState {
  activeSource: AdSource;
  activeProvider: AdProvider | null;
  status: AdSessionStatus;
  errorMessage: string | null;
}

const initialState: AdvertisementState = {
  activeSource: null,
  activeProvider: null,
  status: 'idle',
  errorMessage: null,
};

const advertisementSlice = createSlice({
  name: 'advertisement',
  initialState,
  reducers: {
    adLoadStarted: (state, action: PayloadAction<{ source: AdSource; provider?: AdProvider }>) => {
      state.activeSource = action.payload.source;
      state.activeProvider = action.payload.provider ?? null;
      state.status = 'loading';
      state.errorMessage = null;
    },
    adStartedPlaying: state => {
      state.status = 'playing';
    },
    // Reward must only ever be granted after this action fires, which is only
    // dispatched from a verified provider callback / backend verification response.
    adRewardGranted: state => {
      state.status = 'rewarded';
    },
    adNoFill: state => {
      state.status = 'no_fill';
    },
    adFailed: (state, action: PayloadAction<string>) => {
      state.status = 'error';
      state.errorMessage = action.payload;
    },
    adSessionReset: () => initialState,
  },
});

export const { adLoadStarted, adStartedPlaying, adRewardGranted, adNoFill, adFailed, adSessionReset } =
  advertisementSlice.actions;
export default advertisementSlice.reducer;
