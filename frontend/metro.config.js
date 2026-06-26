/**
 * Metro bundler configuration with NativeWind integration.
 *
 * withNativeWind wraps the default Metro config to:
 * 1. Process the global.css file through Tailwind CSS
 * 2. Transform class names to React Native styles
 * 3. Enable hot reload for style changes
 */
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, {
  // Path to the global CSS file containing Tailwind directives
  input: "./src/global.css",
});
