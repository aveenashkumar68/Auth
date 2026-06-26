/**
 * Navigation Type Definitions
 * 
 * WHY THIS FILE EXISTS:
 * Provides type safety for Expo Router navigation parameters.
 * When navigating to a route with params (e.g., city detail),
 * TypeScript ensures the correct params are passed.
 */
/**
 * Route parameter map — extends Expo Router's type system.
 * Each key is a route path, and the value is the expected params.
 */
export type RootParamList = {
  '/index': undefined;
  '/login': undefined;
  '/register': undefined;
  '/home': undefined;
};
