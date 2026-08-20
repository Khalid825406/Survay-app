module.exports = {
  preset: '@react-native/jest-preset',
  // A handful of RN-ecosystem deps (gesture-handler, reanimated, react-redux,
  // redux-persist, @reduxjs/toolkit -> immer, @tanstack/react-query, etc.)
  // ship ESM-only builds, so rather than hand-maintain an allowlist of which
  // packages need transforming, just transform everything under node_modules.
  transformIgnorePatterns: [],
  setupFiles: ['./jest.setup.js'],
};
