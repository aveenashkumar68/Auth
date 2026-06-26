/**
 * Home Screen
 * 
 * WHY THIS FILE EXISTS:
 * Renders the home landing portal for authenticated users.
 * Displays profile details fetched securely from the Node.js backend.
 * All weather app items (OpenWeatherMap requests, geocoding) have been removed.
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/useAuthStore';
import { authService } from '@/features/auth/services/authService';
import { useToast } from '@/shared/components/feedback/ToastProvider';

export default function HomeScreen() {
  const router = useRouter();
  const { showToast } = useToast();
  const { token, logout, user, isAuthenticated, isInitialized } = useAuthStore();

  const [backendUser, setBackendUser] = useState(user);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Redirect if not authenticated
  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isInitialized, isAuthenticated]);

  // Fetch the latest profile data from the backend on mount
  useEffect(() => {
    const fetchLatestProfile = async () => {
      if (!token) return;
      try {
        setLoadingProfile(true);
        const data = await authService.getProfile(token);
        if (data.success && data.user) {
          setBackendUser(data.user);
        }
      } catch (err: any) {
        console.warn('Backend profile fetch failed. Using cached store data.', err.message);
      } finally {
        setLoadingProfile(false);
      }
    };

    if (isAuthenticated) {
      fetchLatestProfile();
    }
  }, [token, isAuthenticated]);

  const handleLogout = async () => {
    await logout();
    showToast('Logged out successfully', 'info');
    router.replace('/login');
  };

  return (
    <SafeAreaView className="flex-1 bg-surface-light dark:bg-surface-dark">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        className="px-6"
      >
        {/* Top Header Section */}
        <View className="flex-row justify-between items-center mt-8 mb-8">
          <View className="flex-row items-center">
            <View className="w-12 h-12 bg-indigo-500 rounded-2xl items-center justify-center mr-3 shadow-md shadow-indigo-500/20">
              <Ionicons name="person" size={22} color="#FFF" />
            </View>
            <View>
              <Text className="text-xs text-gray-500 dark:text-gray-400">Welcome,</Text>
              {loadingProfile ? (
                <ActivityIndicator size="small" color="#6366F1" className="mt-0.5 align-left" />
              ) : (
                <Text className="text-base font-bold text-gray-900 dark:text-white">
                  {backendUser?.name || 'User'}
                </Text>
              )}
            </View>
          </View>
          <TouchableOpacity
            onPress={handleLogout}
            className="w-10 h-10 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50"
          >
            <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>

        {/* User Info Card */}
        <View className="bg-white dark:bg-slate-800 rounded-3xl p-6 mb-6 border border-gray-100 dark:border-slate-700 shadow-sm">
          <Text className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
            Security Profile Details
          </Text>
          <View className="flex-row justify-between items-center border-b border-gray-50 dark:border-slate-700/50 pb-3 mb-3">
            <Text className="text-gray-500 dark:text-gray-400">Full Name</Text>
            <Text className="font-semibold text-gray-800 dark:text-gray-200">
              {backendUser?.name || 'N/A'}
            </Text>
          </View>
          <View className="flex-row justify-between items-center border-b border-gray-50 dark:border-slate-700/50 pb-3 mb-3">
            <Text className="text-gray-500 dark:text-gray-400">Email Address</Text>
            <Text className="font-semibold text-gray-800 dark:text-gray-200">
              {backendUser?.email || 'N/A'}
            </Text>
          </View>
          <View className="flex-row justify-between items-center border-b border-gray-50 dark:border-slate-700/50 pb-3 mb-3">
            <Text className="text-gray-500 dark:text-gray-400">User ID</Text>
            <Text className="font-mono text-xs text-gray-600 dark:text-gray-400">
              {backendUser?.id || 'N/A'}
            </Text>
          </View>
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-500 dark:text-gray-400">Session Status</Text>
            <View className="bg-green-100 dark:bg-green-900/30 px-2.5 py-0.5 rounded-full">
              <Text className="text-xs font-semibold text-green-600 dark:text-green-400">
                Connected
              </Text>
            </View>
          </View>
        </View>

        {/* Dashboard Portal Information */}
        <View className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-sm mb-8">
          <View className="items-center py-6">
            <View className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/20 rounded-full items-center justify-center mb-4">
              <Ionicons name="lock-open-outline" size={30} color="#6366F1" />
            </View>
            <Text className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Secure Landing Area
            </Text>
            <Text className="text-sm text-gray-500 dark:text-gray-400 text-center px-4">
              This is your primary portal space. Your login token was successfully verified with the backend, allowing access to this dashboard.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
