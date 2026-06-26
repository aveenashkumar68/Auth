/**
 * Root Layout — App Entry Point
 * 
 * WHY THIS FILE EXISTS:
 * This is the top-level layout that wraps the entire app.
 * Initializes theme and authentication state on start.
 */

import React, { useEffect } from 'react';
import { View, useColorScheme } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastProvider } from '@/shared/components/feedback/ToastProvider';
import { ErrorBoundary } from '@/shared/components/feedback/ErrorBoundary';
import { useThemeStore } from '@/store/useThemeStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';

// Import global CSS for NativeWind
import '../global.css';

export default function RootLayout() {
  const systemColorScheme = useColorScheme();
  const { setColorScheme } = useNativeWindColorScheme();
  const { isDark, isLoaded: themeLoaded, loadTheme } = useThemeStore();
  const { initialize } = useAuthStore();

  // Load persisted state and auth on app start
  useEffect(() => {
    loadTheme(systemColorScheme === 'dark');
    initialize();
  }, []);

  // Synchronize NativeWind's colorScheme when isDark or themeLoaded changes
  useEffect(() => {
    if (themeLoaded) {
      setColorScheme(isDark ? 'dark' : 'light');
    }
  }, [isDark, themeLoaded, setColorScheme]);

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <ToastProvider>
          <View className={`flex-1 ${isDark ? 'dark' : ''}`}>
            <View className="flex-1 bg-surface-light dark:bg-surface-dark">
              <StatusBar style={isDark ? 'light' : 'dark'} />
              <Stack
                screenOptions={{
                  headerShown: false,
                  animation: 'slide_from_right',
                  contentStyle: {
                    backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                  },
                }}
              >
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="login" options={{ headerShown: false }} />
                <Stack.Screen name="register" options={{ headerShown: false }} />
                <Stack.Screen name="home" options={{ headerShown: false }} />
              </Stack>
            </View>
          </View>
        </ToastProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
