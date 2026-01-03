const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);
  
  // Suppress warnings about react-native-reanimated legacy API
  // These are expected when using drawer navigation on web with reanimated v3
  if (config.module) {
    if (!config.module.rules) {
      config.module.rules = [];
    }
  }

  // Configure webpack to ignore these specific warnings
  if (!config.ignoreWarnings) {
    config.ignoreWarnings = [];
  }
  
  config.ignoreWarnings.push(
    /export.*was not found in 'react-native-reanimated'/,
    {
      module: /node_modules\/@react-navigation\/drawer/,
    }
  );

  return config;
};

