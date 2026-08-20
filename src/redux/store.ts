import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist';
import { mmkvPersistStorage } from './mmkvPersistStorage';
import { authEvents } from '@services/api/authEvents';

import authReducer, { loggedOut } from './slices/authSlice';
import userReducer, { userCleared } from './slices/userSlice';
import surveyReducer, { sessionCleared } from './slices/surveySlice';
import walletReducer, { walletCleared } from './slices/walletSlice';
import advertisementReducer from './slices/advertisementSlice';
import notificationReducer, { notificationsCleared } from './slices/notificationSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  survey: surveyReducer,
  wallet: walletReducer,
  advertisement: advertisementReducer,
  notification: notificationReducer,
});

const persistConfig = {
  key: 'root',
  storage: mmkvPersistStorage,
  // Session status (auth), profile (user) and the wallet snapshot are worth
  // persisting for instant paint on cold start. Survey session, ad session
  // and notification unread count are ephemeral/re-derived and stay out.
  whitelist: ['auth', 'user', 'wallet'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// The axios client emits this when a token refresh fails (expired/revoked
// refresh token). Clearing session-scoped slices here keeps that single
// source of truth in the api layer instead of duplicating 401 handling
// inside every screen/thunk that calls the API.
authEvents.onSessionExpired(() => {
  store.dispatch(loggedOut());
  store.dispatch(userCleared());
  store.dispatch(walletCleared());
  store.dispatch(sessionCleared());
  store.dispatch(notificationsCleared());
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
