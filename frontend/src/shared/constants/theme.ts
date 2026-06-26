/**
 * Theme Constants — Design Tokens
 * 
 * WHY THIS FILE EXISTS:
 * Defines the complete design system as TypeScript constants. While NativeWind
 * handles styling via Tailwind classes, these tokens are used for:
 * 1. Programmatic color access (e.g., chart colors, dynamic gradients)
 * 2. Status bar and navigation bar theming (requires raw color values)
 * 3. Third-party library theming that doesn't support Tailwind classes
 */

/** Light theme color palette */
export const LIGHT_THEME = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceSecondary: '#F1F5F9',
  text: '#0F172A',
  textSecondary: '#64748B',
  textTertiary: '#94A3B8',
  border: '#E2E8F0',
  primary: '#6366F1',
  primaryLight: '#EEF2FF',
  accent: '#F97316',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  statusBar: 'dark' as const,
} as const;

/** Dark theme color palette */
export const DARK_THEME = {
  background: '#0F172A',
  surface: '#1E293B',
  surfaceSecondary: '#334155',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  border: '#334155',
  primary: '#818CF8',
  primaryLight: '#312E81',
  accent: '#FB923C',
  success: '#34D399',
  warning: '#FBBF24',
  error: '#F87171',
  info: '#60A5FA',
  statusBar: 'light' as const,
} as const;

/** Weather condition gradients — used for dynamic backgrounds */
export const WEATHER_GRADIENTS = {
  clearDay: ['#4FC3F7', '#0288D1'],
  clearNight: ['#1A237E', '#0D1B2A'],
  cloudy: ['#78909C', '#546E7A'],
  rainy: ['#455A64', '#263238'],
  stormy: ['#37474F', '#1A237E'],
  snowy: ['#ECEFF1', '#B0BEC5'],
  foggy: ['#90A4AE', '#78909C'],
  sunset: ['#FF8A65', '#E65100'],
} as const;

/** Tab bar icon names (Ionicons) */
export const TAB_ICONS = {
  home: { active: 'cloud', inactive: 'cloud-outline' },
  search: { active: 'search', inactive: 'search-outline' },
  favorites: { active: 'heart', inactive: 'heart-outline' },
  profile: { active: 'person', inactive: 'person-outline' },
} as const;
