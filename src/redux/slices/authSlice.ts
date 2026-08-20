import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AuthStatus = 'initializing' | 'authenticated' | 'unauthenticated';

interface AuthState {
  status: AuthStatus;
  userId: string | null;
}

const initialState: AuthState = {
  status: 'initializing',
  userId: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sessionRestored: (state, action: PayloadAction<{ userId: string } | null>) => {
      if (action.payload) {
        state.status = 'authenticated';
        state.userId = action.payload.userId;
      } else {
        state.status = 'unauthenticated';
        state.userId = null;
      }
    },
    loggedIn: (state, action: PayloadAction<{ userId: string }>) => {
      state.status = 'authenticated';
      state.userId = action.payload.userId;
    },
    loggedOut: state => {
      state.status = 'unauthenticated';
      state.userId = null;
    },
  },
});

export const { sessionRestored, loggedIn, loggedOut } = authSlice.actions;
export default authSlice.reducer;
