module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    '@babel/plugin-transform-export-namespace-from',
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@assets': './assets',
          '@types': './src/types',
        },
      },
    ],
    // Плагин переехал в worklets: `react-native-reanimated/plugin` в 4.x —
    // лишь реэкспорт `react-native-worklets/plugin`. Держать последним.
    'react-native-worklets/plugin',
  ],
}
