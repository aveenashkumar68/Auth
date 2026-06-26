/**
 * Input Component
 * 
 * WHY THIS FILE EXISTS:
 * Reusable text input with label, error state, and icon support.
 * Consistent styling across all forms (auth, search, etc.).
 */

import React from 'react';
import { View, Text, TextInput, type TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  /** Input label */
  label?: string;
  /** Error message to display */
  error?: string;
  /** Left icon component */
  leftIcon?: React.ReactNode;
  /** Right icon component */
  rightIcon?: React.ReactNode;
  /** Container className override */
  containerClassName?: string;
}

/**
 * Design system text input with label and error display.
 * 
 * @example
 * <Input
 *   label="Email"
 *   placeholder="you@example.com"
 *   error={emailError}
 *   leftIcon={<Ionicons name="mail" />}
 * />
 */
export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  containerClassName = '',
  className = '',
  ...props
}: InputProps) {
  return (
    <View className={`mb-4 ${containerClassName}`}>
      {/* Label */}
      {label && (
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
        </Text>
      )}

      {/* Input container */}
      <View
        className={`
          flex-row items-center
          bg-white dark:bg-slate-800
          border rounded-2xl px-4
          ${error ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}
        `}
      >
        {/* Left icon */}
        {leftIcon && <View className="mr-3">{leftIcon}</View>}

        {/* Text input */}
        <TextInput
          className={`
            flex-1 py-3.5 text-base
            text-gray-900 dark:text-white
            ${className}
          `}
          placeholderTextColor="#94A3B8"
          {...props}
        />

        {/* Right icon */}
        {rightIcon && <View className="ml-3">{rightIcon}</View>}
      </View>

      {/* Error message */}
      {error && (
        <Text className="text-sm text-red-500 mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
}
