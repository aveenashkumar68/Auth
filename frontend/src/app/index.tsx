/**
 * Root Entry Point
 * 
 * WHY THIS FILE EXISTS:
 * Serves as the landing route of the application.
 * Computes authentication status and routes to login or home.
 */

import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';

export default function Index() {
  const router = useRouter();
  const { isAuthenticated, isInitialized } = useAuthStore();

  useEffect(() => {
    if (isInitialized) {
      if (isAuthenticated) {
        router.replace('/home');
      } else {
        router.replace('/login');
      }
    }
  }, [isInitialized, isAuthenticated]);

  return (
    <View className="flex-1 justify-center items-center bg-surface-light dark:bg-surface-dark">
      <ActivityIndicator size="large" color="#6366F1" />
    </View>
  );
}
