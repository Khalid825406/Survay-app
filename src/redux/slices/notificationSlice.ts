import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NotificationState {
  unreadCount: number;
  fcmToken: string | null;
  permissionGranted: boolean;
}

const initialState: NotificationState = {
  unreadCount: 0,
  fcmToken: null,
  permissionGranted: false,
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    fcmTokenSet: (state, action: PayloadAction<string | null>) => {
      state.fcmToken = action.payload;
    },
    permissionStatusSet: (state, action: PayloadAction<boolean>) => {
      state.permissionGranted = action.payload;
    },
    unreadCountSet: (state, action: PayloadAction<number>) => {
      state.unreadCount = action.payload;
    },
    unreadCountIncremented: state => {
      state.unreadCount += 1;
    },
    notificationsCleared: () => initialState,
  },
});

export const {
  fcmTokenSet,
  permissionStatusSet,
  unreadCountSet,
  unreadCountIncremented,
  notificationsCleared,
} = notificationSlice.actions;
export default notificationSlice.reducer;
