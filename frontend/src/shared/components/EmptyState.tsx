/**
 * EmptyState — Displayed when a list or section has no data
 */
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from './ui/Button';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon = 'cloud-outline',
  title,
  subtitle,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <View className="bg-primary-50 dark:bg-primary-950 rounded-full p-6 mb-5">
        <Ionicons name={icon} size={40} color="#6366F1" />
      </View>

      <Text className="text-lg font-bold text-gray-900 dark:text-white text-center mb-2">
        {title}
      </Text>

      {subtitle && (
        <Text className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
          {subtitle}
        </Text>
      )}

      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          variant="primary"
          size="md"
          onPress={onAction}
        />
      )}
    </View>
  );
}
