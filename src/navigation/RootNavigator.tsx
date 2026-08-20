import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '@redux/hooks';
import { useBootstrapSession } from '@features/authentication/hooks/useAuth';
import { SplashScreen } from '@features/authentication/screens';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { ready } = useBootstrapSession();
  const authStatus = useAppSelector(state => state.auth.status);

  const showSplash = !ready || authStatus === 'initializing';

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {showSplash ? (
        <Stack.Screen name="Splash" component={SplashScreen} />
      ) : authStatus === 'authenticated' ? (
        <Stack.Screen name="App" component={AppNavigator} />
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
}
