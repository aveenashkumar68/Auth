/**
 * App-Wide Constants
 * 
 * WHY THIS FILE EXISTS:
 * Centralizes all configuration values and storage keys used across the app.
 */

/** Secure storage keys — used with Expo Secure Store */
export const STORAGE_KEYS = {
  THEME: 'portal_theme',
  AUTH_TOKEN: 'portal_auth_token',
  AUTH_USER: 'portal_auth_user',
} as const;

/** App metadata */
export const APP_INFO = {
  NAME: 'Secure Profile Portal',
  VERSION: '1.0.0',
  DESCRIPTION: 'A secure user registration and login application.',
} as const;
