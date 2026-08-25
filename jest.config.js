module.exports = {
  // RN 0.87 больше не отдаёт пресет из своего корня — он вынесен в
  // отдельный пакет @react-native/jest-preset той же версии.
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.js'], // Change to .js
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|@react-navigation|react-native-reanimated|react-native-gesture-handler|react-native-safe-area-context|react-native-config|@shopify/flash-list|react-native-webview)/)',
  ],
}
