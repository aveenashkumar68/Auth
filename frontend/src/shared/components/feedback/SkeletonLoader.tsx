/**
 * SkeletonLoader — Shimmer placeholder for loading states
 * 
 * WHY THIS FILE EXISTS:
 * Shows content placeholders while data loads, improving perceived performance.
 * Uses Reanimated for smooth shimmer animation.
 */

import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface SkeletonLoaderProps {
  /** Width — use Tailwind class or number */
  width?: number | string;
  /** Height */
  height?: number;
  /** Border radius */
  borderRadius?: number;
  /** Additional className */
  className?: string;
}

/**
 * Skeleton loading placeholder with shimmer animation.
 * 
 * @example
 * <SkeletonLoader className="w-full h-6 rounded-lg" />
 * <SkeletonLoader className="w-24 h-24 rounded-full" />
 */
export function SkeletonLoader({
  className = '',
}: SkeletonLoaderProps) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    // Animate opacity for shimmer effect
    opacity.value = withRepeat(
      withTiming(0.7, { duration: 1000, easing: Easing.ease }),
      -1, // Repeat forever
      true // Reverse
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className={`bg-gray-200 dark:bg-gray-700 ${className}`}
    />
  );
}

/**
 * Pre-composed skeleton for the weather card layout.
 */
export function WeatherCardSkeleton() {
  return (
    <View className="px-6 py-4">
      {/* City name skeleton */}
      <SkeletonLoader className="w-32 h-5 rounded-lg mb-6" />

      {/* Temperature skeleton */}
      <SkeletonLoader className="w-28 h-16 rounded-2xl mb-4" />

      {/* Description skeleton */}
      <SkeletonLoader className="w-40 h-4 rounded-lg mb-8" />

      {/* Details grid skeleton */}
      <View className="flex-row flex-wrap gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <SkeletonLoader key={i} className="w-[30%] h-20 rounded-2xl" />
        ))}
      </View>

      {/* Hourly skeleton */}
      <SkeletonLoader className="w-full h-28 rounded-2xl mt-6" />

      {/* Daily skeleton */}
      <SkeletonLoader className="w-full h-64 rounded-2xl mt-4" />
    </View>
  );
}
