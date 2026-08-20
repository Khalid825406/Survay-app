import { useCallback, useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';
import { authApi, profileApi } from '@services/api';
import { clearTokens, getTokens, saveTokens } from '@storage/secureStorage';
import { env } from '@config/env';
import { useAppDispatch } from '@redux/hooks';
import { loggedIn, loggedOut, sessionRestored } from '@redux/slices/authSlice';
import { profileSet, userCleared } from '@redux/slices/userSlice';
import { walletCleared } from '@redux/slices/walletSlice';
import { AuthResponse } from '@/types';

// No country picker in the UI yet — every phone number the app collects is
// assumed to be an Indian mobile number (matches the existing 10-digit regex).
const DEFAULT_COUNTRY_CODE = '+91';

let googleConfigured = false;
function ensureGoogleSignInConfigured() {
  if (googleConfigured) return;
  GoogleSignin.configure({ webClientId: env.googleWebClientId });
  googleConfigured = true;
}

async function persistAuthResponse(response: AuthResponse, dispatch: ReturnType<typeof useAppDispatch>) {
  await saveTokens({
    accessToken: response.tokens.accessToken,
    refreshToken: response.tokens.refreshToken,
  });
  dispatch(profileSet(response.user));
  dispatch(loggedIn({ userId: response.user.id }));
}

/** Signs into Firebase and completes login on our own backend with the resulting ID token. */
async function completeFirebaseLogin(
  credential: FirebaseAuthTypes.AuthCredential,
  dispatch: ReturnType<typeof useAppDispatch>,
) {
  await auth().signInWithCredential(credential);
  const idToken = await auth().currentUser?.getIdToken(true);
  if (!idToken) throw new Error('Could not obtain a Firebase ID token.');

  const response = await authApi.loginWithFirebase({ idToken });
  await persistAuthResponse(response, dispatch);
}

/** Runs once at app startup: restores the session from the secure token store. */
export function useBootstrapSession() {
  const dispatch = useAppDispatch();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const tokens = await getTokens();
      if (!tokens) {
        if (!cancelled) {
          dispatch(sessionRestored(null));
          setReady(true);
        }
        return;
      }

      try {
        const user = await profileApi.getMe();
        if (cancelled) return;
        dispatch(profileSet(user));
        dispatch(sessionRestored({ userId: user.id }));
      } catch {
        // Access token invalid/expired and refresh already failed inside the
        // client interceptor (which clears tokens itself) -> treat as logged out.
        if (!cancelled) dispatch(sessionRestored(null));
      } finally {
        if (!cancelled) setReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  return { ready };
}

/** Step 1 of phone login: sends the SMS via Firebase and returns a confirmation handle for useVerifyPhoneOtp. */
export function useSendPhoneOtp() {
  return useMutation({
    mutationFn: (phone: string) => auth().signInWithPhoneNumber(`${DEFAULT_COUNTRY_CODE}${phone}`),
  });
}

/** Step 2 of phone login: confirms the code with Firebase, then logs into our backend. */
export function useVerifyPhoneOtp() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async ({
      confirmation,
      code,
    }: {
      confirmation: FirebaseAuthTypes.ConfirmationResult;
      code: string;
    }) => {
      const result = await confirmation.confirm(code);
      const idToken = await result?.user.getIdToken(true);
      if (!idToken) throw new Error('Could not obtain a Firebase ID token.');

      const response = await authApi.loginWithFirebase({ idToken });
      await persistAuthResponse(response, dispatch);
    },
  });
}

export function useGoogleLogin() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async () => {
      ensureGoogleSignInConfigured();
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const response = await GoogleSignin.signIn();
      if (!isSuccessResponse(response) || !response.data.idToken) {
        throw new Error('Google sign-in was cancelled.');
      }

      const { accessToken } = await GoogleSignin.getTokens();
      const credential = auth.GoogleAuthProvider.credential(response.data.idToken, accessToken);
      await completeFirebaseLogin(credential, dispatch);
    },
  });
}

export function useLogout() {
  const dispatch = useAppDispatch();

  return useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // best-effort: proceed to clear local session even if the network call fails
    }
    await clearTokens();
    if (googleConfigured) {
      GoogleSignin.signOut().catch(() => undefined);
    }
    auth()
      .signOut()
      .catch(() => undefined);
    dispatch(loggedOut());
    dispatch(userCleared());
    dispatch(walletCleared());
  }, [dispatch]);
}
