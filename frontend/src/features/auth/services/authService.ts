/**
 * Auth Service
 * 
 * WHY THIS FILE EXISTS:
 * Handles networking logic for communication with our Node.js/Express backend database.
 * Uses expo-constants to dynamically resolve the host IP for emulators, simulators, and physical devices.
 */

import axios from 'axios';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Dynamically resolve backend IP to support emulators and physical devices via Expo Go
const getBackendUrl = (): string => {
  // Constants.expoConfig?.hostUri contains the developer machine's IP (e.g. "192.168.1.5:8081")
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    return `http://${ip}:8000`;
  }
  
  // Fallbacks for production or standalone builds
  return Platform.OS === 'android' 
    ? 'http://10.0.2.2:8000' 
    : 'http://localhost:8000';
};

const BACKEND_URL = getBackendUrl();

console.log(`🔌 Auth API configured with Base URL: ${BACKEND_URL}`);

const authApi = axios.create({
  baseURL: BACKEND_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  /**
   * Register a new user
   */
  register: async (name: string, email: string, password: string) => {
    try {
      console.log(`🌐 POST /api/auth/register request to ${BACKEND_URL}`);
      const response = await authApi.post('/api/auth/register', {
        name,
        email,
        password,
      });
      return response.data;
    } catch (error: any) {
      console.error(`❌ POST /api/auth/register error:`, error.message);
      const message = error.response?.data?.message || 'Failed to register. Please try again.';
      throw new Error(message);
    }
  },

  /**
   * Log in an existing user
   */
  login: async (email: string, password: string) => {
    try {
      console.log(`🌐 POST /api/auth/login request to ${BACKEND_URL}`);
      const response = await authApi.post('/api/auth/login', {
        email,
        password,
      });
      return response.data;
    } catch (error: any) {
      console.error(`❌ POST /api/auth/login error:`, error.message);
      const message = error.response?.data?.message || 'Invalid email or password.';
      throw new Error(message);
    }
  },

  /**
   * Retrieve the profile of the logged-in user
   */
  getProfile: async (token: string) => {
    try {
      console.log(`🌐 GET /api/auth/profile request to ${BACKEND_URL}`);
      const response = await authApi.get('/api/auth/profile', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`❌ GET /api/auth/profile error:`, error.message);
      const message = error.response?.data?.message || 'Failed to load profile details.';
      throw new Error(message);
    }
  },
};
