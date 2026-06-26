/**
 * Badge Component — Small status indicators (e.g., "Live", "Offline")
 */
import React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  className?: string;
}

export function Badge({ label, variant = 'default', className = '' }: BadgeProps) {
  const variants: Record<string, string> = {
    default: 'bg-gray-100 dark:bg-gray-700',
    success: 'bg-emerald-100 dark:bg-emerald-900/30',
    warning: 'bg-amber-100 dark:bg-amber-900/30',
    error: 'bg-red-100 dark:bg-red-900/30',
    info: 'bg-blue-100 dark:bg-blue-900/30',
  };

  const textVariants: Record<string, string> = {
    default: 'text-gray-600 dark:text-gray-300',
    success: 'text-emerald-700 dark:text-emerald-400',
    warning: 'text-amber-700 dark:text-amber-400',
    error: 'text-red-700 dark:text-red-400',
    info: 'text-blue-700 dark:text-blue-400',
  };

  return (
    <View className={`px-2.5 py-1 rounded-full ${variants[variant]} ${className}`}>
      <Text className={`text-xs font-semibold ${textVariants[variant]}`}>
        {label}
      </Text>
    </View>
  );
}
