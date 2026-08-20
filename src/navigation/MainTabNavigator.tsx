import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '@features/home/screens/HomeScreen';
import { SurveyListScreen } from '@features/survey/screens/SurveyListScreen';
import { WalletScreen } from '@features/wallet/screens/WalletScreen';
import { ProfileScreen } from '@features/profile/screens/ProfileScreen';
import { CustomTabBar } from './CustomTabBar';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        // The custom tab bar floats (position: absolute) over content, so
        // reserve clearance at the bottom of every tab's scene to keep it
        // from covering the last bit of scrollable content.
        sceneStyle: { paddingBottom: 96 },
      }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="Surveys" component={SurveyListScreen} options={{ title: 'Surveys' }} />
      <Tab.Screen name="Wallet" component={WalletScreen} options={{ title: 'Wallet' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
