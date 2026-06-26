/**
 * Secure Storage Service
 * 
 * WHY THIS FILE EXISTS:
 * Wraps Expo Secure Store with typed get/set/delete operations and
 * automatic JSON serialization. Encrypts data on-device:
 * - iOS: Keychain Services
 * - Android: Android Keystore + SharedPreferences
 */

import * as SecureStore from 'expo-secure-store';

export async function setSecureItem(key: string, value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (error) {
    console.error(`Failed to save to secure storage [${key}]:`, error);
    throw error;
  }
}

export async function getSecureItem(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.error(`Failed to read from secure storage [${key}]:`, error);
    return null;
  }
}

export async function deleteSecureItem(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.error(`Failed to delete from secure storage [${key}]:`, error);
  }
}

export async function setSecureJSON<T>(key: string, value: T): Promise<void> {
  const jsonString = JSON.stringify(value);
  await setSecureItem(key, jsonString);
}

export async function getSecureJSON<T>(key: string, fallback: T): Promise<T> {
  const jsonString = await getSecureItem(key);
  if (!jsonString) return fallback;

  try {
    return JSON.parse(jsonString) as T;
  } catch {
    console.warn(`Failed to parse JSON from secure storage [${key}]`);
    return fallback;
  }
}
