import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabNavigator } from './MainTabNavigator';
import { SurveyDetailScreen, SurveyTakeScreen, SurveyCompleteScreen } from '@features/survey/screens';
import { WithdrawScreen } from '@features/withdraw/screens';
import { NotificationsScreen } from '@features/notification/screens';
import { EditProfileScreen } from '@features/profile/screens';
import { LeaderboardScreen } from '@features/leaderboard/screens';
import { AppInstallListScreen } from '@features/appInstall/screens';
import { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

/**
 * Screens pushed here render full-screen over the bottom tab bar regardless
 * of which tab launched them (e.g. a survey opened from Home's featured
 * card or from the Surveys tab list both land on the same SurveyDetail).
 */
export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="SurveyDetail" component={SurveyDetailScreen} />
      <Stack.Screen
        name="SurveyTake"
        component={SurveyTakeScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen
        name="SurveyComplete"
        component={SurveyCompleteScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen
        name="Withdraw"
        component={WithdrawScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
      <Stack.Screen name="AppInstalls" component={AppInstallListScreen} />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
