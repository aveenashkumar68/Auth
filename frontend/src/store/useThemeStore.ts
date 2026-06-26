/**
 * Theme Store — Zustand
 * 
 * WHY THIS FILE EXISTS:
 * Manages dark/light mode state with persistence via Expo Secure Store.
 * Uses Zustand for simplicity — no boilerplate, no providers needed.
 * 
 * The theme state is:
 * 1. Read by the root layout to set NativeWind's colorScheme
 * 2. Read by components using dark: Tailwind variants
 * 3. Persisted to survive app restarts
 */

import { create } from 'zustand';
import { STORAGE_KEYS } from '@/shared/constants/app';
import { getSecureItem, setSecureItem } from '@/shared/services/secureStorage';

interface ThemeState {
  /** Whether dark mode is active */
  isDark: boolean;
  /** Whether the theme has been loaded from storage */
  isLoaded: boolean;
  /** Toggle between dark and light mode */
  toggleTheme: () => void;
  /** Set dark mode explicitly */
  setDark: (isDark: boolean) => void;
  /** Load persisted theme from Secure Store with system fallback */
  loadTheme: (systemIsDark?: boolean) => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  isDark: false,
  isLoaded: false,

  toggleTheme: () => {
    const newValue = !get().isDark;
    set({ isDark: newValue });
    // Persist asynchronously — don't block the UI toggle
    setSecureItem(STORAGE_KEYS.THEME, JSON.stringify(newValue));
  },

  setDark: (isDark: boolean) => {
    set({ isDark });
    setSecureItem(STORAGE_KEYS.THEME, JSON.stringify(isDark));
  },

  loadTheme: async (systemIsDark = false) => {
    try {
      const stored = await getSecureItem(STORAGE_KEYS.THEME);
      if (stored !== null) {
        set({ isDark: JSON.parse(stored), isLoaded: true });
      } else {
        set({ isDark: systemIsDark, isLoaded: true });
      }
    } catch {
      // If loading fails, default to system preference
      set({ isDark: systemIsDark, isLoaded: true });
    }
  },
}));
