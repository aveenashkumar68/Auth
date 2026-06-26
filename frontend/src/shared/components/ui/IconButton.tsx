/**
 * IconButton — Circular icon-only button for toolbar actions
 */
import React from 'react';
import { TouchableOpacity, type TouchableOpacityProps } from 'react-native';

interface IconButtonProps extends TouchableOpacityProps {
  icon: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'ghost';
}

export function IconButton({
  icon,
  size = 'md',
  variant = 'default',
  className = '',
  ...props
}: IconButtonProps) {
  const sizeStyles: Record<string, string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const variantStyles: Record<string, string> = {
    default: 'bg-gray-100 dark:bg-gray-800',
    primary: 'bg-primary-500 dark:bg-primary-600',
    ghost: 'bg-transparent',
  };

  return (
    <TouchableOpacity
      className={`
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        rounded-full items-center justify-center
        active:opacity-70
        ${className}
      `}
      activeOpacity={0.7}
      {...props}
    >
      {icon}
    </TouchableOpacity>
  );
}
