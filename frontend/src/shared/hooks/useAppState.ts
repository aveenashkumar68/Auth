/**
 * useAppState Hook
 * 
 * WHY THIS FILE EXISTS:
 * Listens for app foreground/background state changes.
 * When the user returns to the app, we can trigger data refetches
 * to ensure weather data is current.
 */

import { useEffect, useRef } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

/**
 * Calls a callback when the app transitions from background to foreground.
 * 
 * @param onForeground - Function to call when app comes to foreground
 * 
 * @example
 * useAppState(() => {
 *   // Refetch weather data when user returns to the app
 *   queryClient.invalidateQueries({ queryKey: ['weather'] });
 * });
 */
export function useAppState(onForeground?: () => void): AppStateStatus {
  const appState = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      // Detect transition from background/inactive → active (foreground)
      if (
        appState.current.match(/inactive|background/) &&
        nextState === 'active'
      ) {
        onForeground?.();
      }

      appState.current = nextState;
    });

    return () => subscription.remove();
  }, [onForeground]);

  return appState.current;
}
