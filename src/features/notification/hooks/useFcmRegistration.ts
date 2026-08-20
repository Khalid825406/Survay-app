import { useEffect } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { notificationApi } from '@services/api';
import { useAppSelector } from '@redux/hooks';
import { useToast } from '@components/Toast';

/**
 * Requests notification permission, registers the device's FCM token with
 * the backend, and keeps it fresh. Runs once the user is authenticated —
 * registration needs the Bearer token the api client attaches automatically.
 */
export function useFcmRegistration() {
  const authStatus = useAppSelector(state => state.auth.status);
  const queryClient = useQueryClient();
  const { show } = useToast();

  useEffect(() => {
    if (authStatus !== 'authenticated') return;

    let unsubscribeOnMessage: (() => void) | undefined;
    let unsubscribeOnTokenRefresh: (() => void) | undefined;
    let unsubscribeOnNotificationOpened: (() => void) | undefined;
    let cancelled = false;

    const registerToken = async (token: string) => {
      try {
        await notificationApi.registerFcmToken({
          fcmToken: token,
          platform: Platform.OS === 'ios' ? 'ios' : 'android',
        });
      } catch {
        // Best-effort — a failed registration just means this device won't
        // receive push until the next successful attempt (app restart, token refresh).
      }
    };

    (async () => {
      if (Platform.OS === 'android' && Platform.Version >= 33) {
        await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS).catch(() => undefined);
      }
      await messaging().requestPermission().catch(() => undefined);

      if (cancelled) return;

      const token = await messaging().getToken().catch(() => null);
      if (token) await registerToken(token);
    })();

    unsubscribeOnTokenRefresh = messaging().onTokenRefresh(registerToken);

    unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
      if (remoteMessage.notification?.title) {
        show({ message: remoteMessage.notification.title, type: 'info' });
      }
    });

    unsubscribeOnNotificationOpened = messaging().onNotificationOpenedApp(() => {
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
    });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
        }
      });

    return () => {
      cancelled = true;
      unsubscribeOnMessage?.();
      unsubscribeOnTokenRefresh?.();
      unsubscribeOnNotificationOpened?.();
    };
  }, [authStatus, queryClient, show]);
}
