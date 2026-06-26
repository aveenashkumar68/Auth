/**
 * Error Boundary + Error Fallback
 * 
 * WHY THIS FILE EXISTS:
 * Catches JavaScript errors in the component tree and displays a
 * user-friendly fallback UI instead of crashing the app.
 * Each screen is wrapped in an ErrorBoundary for isolation.
 */

import React, { Component, type ErrorInfo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * React Error Boundary — catches rendering errors in child components.
 * 
 * @example
 * <ErrorBoundary>
 *   <WeatherScreen />
 * </ErrorBoundary>
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log error for debugging — in production, send to error tracking service
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <ErrorFallback
          error={this.state.error}
          onRetry={this.handleRetry}
        />
      );
    }

    return this.props.children;
  }
}

/**
 * Default error fallback UI with retry button.
 */
export function ErrorFallback({
  error,
  onRetry,
}: {
  error: Error | null;
  onRetry: () => void;
}) {
  return (
    <View className="flex-1 items-center justify-center px-8 bg-surface-light dark:bg-surface-dark">
      <View className="bg-red-100 dark:bg-red-900/20 rounded-full p-6 mb-6">
        <Ionicons name="alert-circle-outline" size={48} color="#EF4444" />
      </View>

      <Text className="text-xl font-bold text-gray-900 dark:text-white mb-2 text-center">
        Something went wrong
      </Text>

      <Text className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
        {error?.message || 'An unexpected error occurred. Please try again.'}
      </Text>

      <TouchableOpacity
        onPress={onRetry}
        className="bg-primary-500 rounded-2xl px-8 py-3 active:opacity-80"
        activeOpacity={0.8}
      >
        <Text className="text-white font-semibold text-base">Try Again</Text>
      </TouchableOpacity>
    </View>
  );
}
