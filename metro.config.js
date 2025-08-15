const { getDefaultConfig } = require('@expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Ensure that 'react-native-web' is correctly transpiled for the web platform.
// This is a common fix for 'import.meta' errors in Expo web builds,
// as it ensures that the necessary Babel transformations are applied.
config.resolver.extraNodeModules = {
  'react-native-web': path.resolve(__dirname, 'node_modules/react-native-web'),
};

// This might also be necessary for some packages that use modern module resolution features.
config.resolver.unstable_enablePackageExports = true;

module.exports = config;