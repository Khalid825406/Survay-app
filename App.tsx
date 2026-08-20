/**
 * @format
 */

import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import mobileAds from 'react-native-google-mobile-ads';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { store, persistor } from '@redux/store';
import { queryClient } from '@services/queryClient';
import { ThemeProvider, useAppTheme } from '@theme/ThemeProvider';
import { ToastProvider } from '@components/Toast';
import { RootNavigator } from '@navigation/RootNavigator';
import { useAppUpdateCheck } from '@features/appUpdate/hooks/useAppUpdateCheck';
import { UpdateAvailableModal } from '@features/appUpdate/components/UpdateAvailableModal';
import { useFcmRegistration } from '@features/notification/hooks/useFcmRegistration';

// PersistGate's `loading` fallback renders before ThemeProvider mounts, so it
// cannot use useAppTheme() — keep it dependency-free.
function PersistGateFallback() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}

function AppContent() {
  const { scheme, navigationTheme, colors } = useAppTheme();
  const { info, updateAvailable } = useAppUpdateCheck();
  const [updateDismissed, setUpdateDismissed] = useState(false);

  useEffect(() => {
    mobileAds().initialize();
  }, []);

  useFcmRegistration();

  return (
    <>
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <NavigationContainer theme={navigationTheme}>
        <RootNavigator />
      </NavigationContainer>
      <UpdateAvailableModal
        visible={updateAvailable && !updateDismissed}
        info={info}
        onDismiss={() => setUpdateDismissed(true)}
      />
    </>
  );
}

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ReduxProvider store={store}>
          <PersistGate loading={<PersistGateFallback />} persistor={persistor}>
            <QueryClientProvider client={queryClient}>
              <ThemeProvider>
                <ToastProvider>
                  <AppContent />
                </ToastProvider>
              </ThemeProvider>
            </QueryClientProvider>
          </PersistGate>
        </ReduxProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
