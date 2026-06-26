/**
 * Card Component
 * 
 * WHY THIS FILE EXISTS:
 * Reusable card container with glassmorphism effect.
 * Used for weather cards, detail cards, and content sections.
 */

import React from 'react';
import { View, type ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  /** Card padding variant */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Whether to show a glassmorphism effect */
  glass?: boolean;
  /** Additional className */
  className?: string;
}

/**
 * Design system card with optional glass effect.
 * 
 * @example
 * <Card glass padding="md">
 *   <Text>Weather info here</Text>
 * </Card>
 */
export function Card({
  children,
  padding = 'md',
  glass = false,
  className = '',
  ...props
}: CardProps) {
  const paddingStyles: Record<string, string> = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  return (
    <View
      className={`
        rounded-3xl
        ${glass
          ? 'bg-white/20 dark:bg-white/10 border border-white/30 dark:border-white/10'
          : 'bg-white dark:bg-slate-800 border border-gray-100 dark:border-gray-700'
        }
        ${paddingStyles[padding]}
        ${className}
      `}
      {...props}
    >
      {children}
    </View>
  );
}
