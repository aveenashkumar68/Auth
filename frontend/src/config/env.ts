/**
 * Environment Variables Configuration
 * 
 * WHY THIS FILE EXISTS:
 * Centralizes access to all environment variables with type safety.
 * Expo uses the EXPO_PUBLIC_ prefix to expose env vars to the client bundle.
 */

const getEnvVar = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    console.warn(`⚠️ Missing environment variable: ${key}`);
    return '';
  }
  return value;
};

export const ENV = {
  /** OpenWeatherMap API key for weather data */
  OPENWEATHER_API_KEY: getEnvVar('EXPO_PUBLIC_OPENWEATHER_API_KEY'),

  /** Whether the app is running in development mode */
  IS_DEV: __DEV__,
} as const;
