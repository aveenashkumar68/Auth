/**
 * useNetworkStatus Hook
 * 
 * WHY THIS FILE EXISTS:
 * Monitors network connectivity for offline support.
 * When offline, the app shows cached data with an "Offline" badge.
 * When back online, React Query automatically refetches stale data.
 */

import { useState, useEffect } from 'react';
import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';

interface NetworkStatus {
  /** Whether the device has network connectivity */
  isConnected: boolean;
  /** Whether the network connectivity has been determined */
  isLoaded: boolean;
  /** Connection type (wifi, cellular, etc.) */
  connectionType: string | null;
}

/**
 * Returns the current network connectivity status.
 * Updates in real-time as connectivity changes.
 * 
 * @example
 * const { isConnected } = useNetworkStatus();
 * if (!isConnected) showOfflineBanner();
 */
export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>({
    isConnected: true, // Assume connected initially
    isLoaded: false,
    connectionType: null,
  });

  useEffect(() => {
    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setStatus({
        isConnected: state.isConnected ?? true,
        isLoaded: true,
        connectionType: state.type,
      });
    });

    return () => unsubscribe();
  }, []);

  return status;
}
