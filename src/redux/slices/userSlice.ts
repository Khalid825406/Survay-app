import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NotificationPreferences, User } from '@/types';

interface UserState {
  profile: User | null;
  notificationPreferences: NotificationPreferences;
}

const initialState: UserState = {
  profile: null,
  notificationPreferences: {
    surveyNotifications: true,
    rewardNotifications: true,
    promotionalNotifications: true,
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    profileSet: (state, action: PayloadAction<User | null>) => {
      state.profile = action.payload;
    },
    profileUpdated: (state, action: PayloadAction<Partial<User>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    notificationPreferencesSet: (state, action: PayloadAction<NotificationPreferences>) => {
      state.notificationPreferences = action.payload;
    },
    userCleared: () => initialState,
  },
});

export const { profileSet, profileUpdated, notificationPreferencesSet, userCleared } = userSlice.actions;
export default userSlice.reducer;
