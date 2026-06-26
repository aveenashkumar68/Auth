/**
 * Login Screen
 * 
 * WHY THIS FILE EXISTS:
 * Renders the login form for existing users.
 * Connects directly to the backend database to authenticate.
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { useToast } from '@/shared/components/feedback/ToastProvider';
import { useAuthStore } from '@/store/useAuthStore';
import { authService } from '@/features/auth/services/authService';

export default function LoginScreen() {
  const router = useRouter();
  const { showToast } = useToast();
  const { login: loginStore, isAuthenticated, isInitialized } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Redirect if already authenticated
  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      router.replace('/home');
    }
  }, [isInitialized, isAuthenticated]);

  const validate = () => {
    let isValid = true;
    setEmailError('');
    setPasswordError('');

    if (!email.trim()) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      isValid = false;
    }

    return isValid;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await authService.login(email.trim(), password);
      
      if (response.success && response.token) {
        showToast('Welcome back!', 'success');
        await loginStore(response.token, {
          id: response.user.id,
          name: response.user.name,
          email: response.user.email,
        });
        router.replace('/home');
      } else {
        showToast(response.message || 'Login failed', 'error');
      }
    } catch (err: any) {
      showToast(err.message || 'An error occurred during login', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface-light dark:bg-surface-dark">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          className="px-6"
        >
          {/* Header section with brand logo */}
          <View className="items-center mt-16 mb-10">
            <View className="w-20 h-20 bg-indigo-500 rounded-3xl items-center justify-center shadow-lg shadow-indigo-500/30 mb-6">
              <Ionicons name="shield-checkmark" size={44} color="#FFF" />
            </View>
            <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome Back
            </Text>
            <Text className="text-sm text-gray-500 dark:text-gray-400 text-center px-4">
              Sign in to access your secure profile portal and manage your account.
            </Text>
          </View>

          {/* Form fields */}
          <View className="flex-1">
            <Input
              label="Email Address"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={emailError}
              leftIcon={
                <Ionicons name="mail-outline" size={20} color="#94A3B8" />
              }
            />

            <Input
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              error={passwordError}
              leftIcon={
                <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" />
              }
              rightIcon={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#94A3B8"
                  />
                </TouchableOpacity>
              }
            />

            <Button
              title="Sign In"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isLoading}
              onPress={handleLogin}
              className="mt-6 shadow-md shadow-indigo-500/20"
            />
          </View>

          {/* Footer redirection */}
          <View className="flex-row justify-center items-center py-8">
            <Text className="text-gray-500 dark:text-gray-400">
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text className="font-semibold text-indigo-500 dark:text-indigo-400">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
