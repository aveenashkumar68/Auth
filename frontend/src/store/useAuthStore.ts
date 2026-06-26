/**
 * Authentication Store — Zustand
 * 
 * WHY THIS FILE EXISTS:
 * Manages user session state, tokens, and profiles.
 * Persists details securely on the device so users remain logged in across restarts.
 */

import { create } from 'zustand';
import { STORAGE_KEYS } from '@/shared/constants/app';
import {
  getSecureItem,
  setSecureItem,
  deleteSecureItem,
} from '@/shared/services/secureStorage';

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  isInitialized: false,

  login: async (token: string, user: User) => {
    try {
      await setSecureItem(STORAGE_KEYS.AUTH_TOKEN, token);
      await setSecureItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
      set({ token, user, isAuthenticated: true });
    } catch (error) {
      console.error('Failed to save auth state to storage:', error);
    }
  },

  logout: async () => {
    try {
      await deleteSecureItem(STORAGE_KEYS.AUTH_TOKEN);
      await deleteSecureItem(STORAGE_KEYS.AUTH_USER);
      set({ token: null, user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Failed to clear auth state from storage:', error);
    }
  },

  initialize: async () => {
    try {
      const token = await getSecureItem(STORAGE_KEYS.AUTH_TOKEN);
      const userStr = await getSecureItem(STORAGE_KEYS.AUTH_USER);

      if (token && userStr) {
        const user = JSON.parse(userStr) as User;
        set({ token, user, isAuthenticated: true, isInitialized: true });
      } else {
        set({ token: null, user: null, isAuthenticated: false, isInitialized: true });
      }
    } catch (error) {
      console.error('Failed to initialize auth state:', error);
      set({ token: null, user: null, isAuthenticated: false, isInitialized: true });
    }
  },
}));
