import { NavigatorScreenParams } from '@react-navigation/native';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Otp: { phone: string; confirmation: FirebaseAuthTypes.ConfirmationResult };
};

export type MainTabParamList = {
  Home: undefined;
  Surveys: undefined;
  Wallet: undefined;
  Profile: undefined;
};

/**
 * Screens reachable from any tab (survey detail can be opened from Home's
 * featured card or the Surveys tab list, for example) live one level above
 * the tab navigator so they push full-screen over the tab bar regardless of
 * which tab launched them.
 */
export type AppStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  SurveyDetail: { surveyId: string };
  SurveyTake: { surveyId: string };
  SurveyComplete: { surveyId: string; rewardCoins: number };
  Withdraw: undefined;
  Notifications: undefined;
  EditProfile: undefined;
  Leaderboard: undefined;
  AppInstalls: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppStackParamList>;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
