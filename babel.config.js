module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
        alias: {
          '@': './src',
          '@config': './src/config',
          '@theme': './src/theme',
          '@storage': './src/storage',
          '@redux': './src/redux',
          '@services': './src/services',
          '@navigation': './src/navigation',
          '@components': './src/components',
          '@hooks': './src/hooks',
          '@utils': './src/utils',
          '@constants': './src/constants',
          '@types': './src/types',
          '@features': './src/features',
        },
      },
    ],
    // react-native-worklets/plugin (Reanimated 4 worklet transform) must stay last
    'react-native-worklets/plugin',
  ],
};
