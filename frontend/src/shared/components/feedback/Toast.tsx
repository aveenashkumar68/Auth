/**
 * Toast Notification Component
 * 
 * WHY THIS FILE EXISTS:
 * Provides non-intrusive feedback messages (success, error, info, warning).
 * Slides in from the top with animation and auto-dismisses.
 */

import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  message: string;
  type: ToastType;
  visible: boolean;
  onDismiss: () => void;
  duration?: number;
}

/** Icon and color config per toast type */
const TOAST_CONFIG: Record<ToastType, { icon: keyof typeof Ionicons.glyphMap; bg: string; iconColor: string }> = {
  success: { icon: 'checkmark-circle', bg: 'bg-emerald-500', iconColor: '#FFFFFF' },
  error: { icon: 'alert-circle', bg: 'bg-red-500', iconColor: '#FFFFFF' },
  info: { icon: 'information-circle', bg: 'bg-blue-500', iconColor: '#FFFFFF' },
  warning: { icon: 'warning', bg: 'bg-amber-500', iconColor: '#FFFFFF' },
};

export function Toast({ message, type, visible, onDismiss, duration = 3000 }: ToastProps) {
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  const config = TOAST_CONFIG[type];

  useEffect(() => {
    if (visible) {
      // Slide in
      translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      opacity.value = withTiming(1, { duration: 200 });

      // Auto-dismiss after duration
      translateY.value = withDelay(
        duration,
        withTiming(-100, { duration: 300 }, (finished) => {
          if (finished) runOnJS(onDismiss)();
        })
      );
      opacity.value = withDelay(duration, withTiming(0, { duration: 300 }));
    } else {
      translateY.value = withTiming(-100, { duration: 200 });
      opacity.value = withTiming(0, { duration: 200 });
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (!visible) return null;

  return (
    <Animated.View
      style={[animatedStyle, { paddingTop: insets.top + 8 }]}
      className="absolute top-0 left-0 right-0 z-50 px-4"
    >
      <TouchableOpacity
        onPress={onDismiss}
        activeOpacity={0.9}
        className={`
          ${config.bg} rounded-2xl px-4 py-3 flex-row items-center
          shadow-lg
        `}
      >
        <Ionicons name={config.icon} size={22} color={config.iconColor} />
        <Text className="text-white font-medium text-sm ml-3 flex-1">
          {message}
        </Text>
        <Ionicons name="close" size={18} color="#FFFFFF" />
      </TouchableOpacity>
    </Animated.View>
  );
}
