/**
 * LoadingSpinner — Animated loading indicator
 */
import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'small' | 'large';
  fullScreen?: boolean;
}

export function LoadingSpinner({
  message,
  size = 'large',
  fullScreen = false,
}: LoadingSpinnerProps) {
  return (
    <View
      className={`
        items-center justify-center
        ${fullScreen ? 'flex-1 bg-surface-light dark:bg-surface-dark' : 'py-8'}
      `}
    >
      <ActivityIndicator size={size} color="#6366F1" />
      {message && (
        <Text className="text-sm text-gray-500 dark:text-gray-400 mt-3">
          {message}
        </Text>
      )}
    </View>
  );
}
