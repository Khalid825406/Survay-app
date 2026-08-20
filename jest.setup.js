import 'react-native-gesture-handler/jestSetup';

// react-native-reanimated 4's own mock.js still boots the native Worklets
// module (fails under Jest), so provide a minimal manual mock instead —
// enough for components to render in tests without real animation.
jest.mock('react-native-reanimated', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { View, Text } = require('react-native');
  const Animated = {
    View,
    Text,
    createAnimatedComponent: Component => Component,
  };
  return {
    __esModule: true,
    default: Animated,
    ...Animated,
    useSharedValue: initial => ({ value: initial }),
    useAnimatedStyle: fn => fn(),
    withTiming: (toValue, _config, callback) => {
      if (callback) callback(true);
      return toValue;
    },
    withSpring: (toValue, _config, callback) => {
      if (callback) callback(true);
      return toValue;
    },
    withSequence: (...values) => values[values.length - 1],
    withRepeat: value => value,
    cancelAnimation: jest.fn(),
    Easing: { ease: v => v, linear: v => v },
  };
});

jest.mock('react-native-mmkv', () => {
  const store = new Map();
  return {
    createMMKV: () => ({
      set: (key, value) => store.set(key, value),
      getString: key => (typeof store.get(key) === 'string' ? store.get(key) : undefined),
      getBoolean: key => (typeof store.get(key) === 'boolean' ? store.get(key) : undefined),
      getNumber: key => (typeof store.get(key) === 'number' ? store.get(key) : undefined),
      remove: key => store.delete(key),
      contains: key => store.has(key),
      getAllKeys: () => Array.from(store.keys()),
      clearAll: () => store.clear(),
    }),
  };
});

jest.mock('react-native-keychain', () => ({
  setGenericPassword: jest.fn(() => Promise.resolve(true)),
  getGenericPassword: jest.fn(() => Promise.resolve(false)),
  resetGenericPassword: jest.fn(() => Promise.resolve(true)),
}));

jest.mock('react-native-config', () => ({
  API_BASE_URL: 'https://api.example.com/v1',
  API_TIMEOUT_MS: '15000',
}));

jest.mock('@op-engineering/op-sqlite', () => ({
  open: jest.fn(() => ({
    execute: jest.fn(() => Promise.resolve({ rows: [], rowsAffected: 0 })),
  })),
}));

jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure: jest.fn(),
    hasPlayServices: jest.fn(() => Promise.resolve(true)),
    signIn: jest.fn(),
    signOut: jest.fn(() => Promise.resolve()),
  },
  isSuccessResponse: jest.fn(() => false),
}));

jest.mock('@react-native-firebase/app', () => ({}));
jest.mock('@react-native-firebase/messaging', () => () => ({
  requestPermission: jest.fn(() => Promise.resolve(1)),
  getToken: jest.fn(() => Promise.resolve('mock-fcm-token')),
  onMessage: jest.fn(),
  onTokenRefresh: jest.fn(),
}));
