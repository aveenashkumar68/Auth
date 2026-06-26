/**
 * Button Component
 * 
 * WHY THIS FILE EXISTS:
 * Reusable button with multiple variants (primary, secondary, ghost, danger).
 * Supports loading state, disabled state, and icons.
 * All styling via NativeWind — no inline styles.
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  type TouchableOpacityProps,
} from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  /** Button label text */
  title: string;
  /** Visual variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show loading spinner */
  isLoading?: boolean;
  /** Optional icon component rendered before the title */
  leftIcon?: React.ReactNode;
  /** Full width button */
  fullWidth?: boolean;
}

/**
 * Design system button with variants and loading support.
 * 
 * @example
 * <Button title="Sign In" variant="primary" isLoading={loading} onPress={handleSignIn} />
 */
export function Button({
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  fullWidth = false,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  // Container styles per variant
  const containerStyles: Record<string, string> = {
    primary: 'bg-primary-500 dark:bg-primary-600',
    secondary: 'bg-surface-DEFAULT dark:bg-surface-card-dark border border-gray-200 dark:border-gray-700',
    ghost: 'bg-transparent',
    danger: 'bg-red-500 dark:bg-red-600',
  };

  // Text styles per variant
  const textStyles: Record<string, string> = {
    primary: 'text-white',
    secondary: 'text-gray-800 dark:text-gray-200',
    ghost: 'text-primary-500 dark:text-primary-400',
    danger: 'text-white',
  };

  // Size styles
  const sizeStyles: Record<string, string> = {
    sm: 'py-2 px-4',
    md: 'py-3 px-6',
    lg: 'py-4 px-8',
  };

  const textSizeStyles: Record<string, string> = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <TouchableOpacity
      className={`
        ${containerStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        rounded-2xl flex-row items-center justify-center
        ${isDisabled ? 'opacity-50' : 'active:opacity-80'}
        ${className}
      `}
      disabled={isDisabled}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === 'secondary' || variant === 'ghost' ? '#6366F1' : '#FFFFFF'}
          size="small"
        />
      ) : (
        <>
          {leftIcon && <>{leftIcon}</>}
          <Text
            className={`
              ${textStyles[variant]}
              ${textSizeStyles[size]}
              font-semibold
              ${leftIcon ? 'ml-2' : ''}
            `}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}
