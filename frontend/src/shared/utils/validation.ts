/**
 * Validation Utilities
 * 
 * WHY THIS FILE EXISTS:
 * Centralizes input validation for forms and search inputs.
 * Pure functions — no side effects, easily testable.
 */

/**
 * Validates an email address format.
 * Uses a standard RFC-compliant regex pattern.
 */
export function validateEmail(email: string): { valid: boolean; error?: string } {
  if (!email.trim()) {
    return { valid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }

  return { valid: true };
}

/**
 * Validates a password meets minimum requirements.
 * Requirements: 8+ characters, at least 1 uppercase, 1 lowercase, 1 number.
 */
export function validatePassword(password: string): { valid: boolean; error?: string } {
  if (!password) {
    return { valid: false, error: 'Password is required' };
  }

  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters' };
  }

  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one uppercase letter' };
  }

  if (!/[a-z]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one lowercase letter' };
  }

  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one number' };
  }

  return { valid: true };
}

/**
 * Validates a city name for search queries.
 * Prevents empty searches and limits character types.
 */
export function validateCityName(name: string): { valid: boolean; error?: string } {
  const trimmed = name.trim();

  if (!trimmed) {
    return { valid: false, error: 'Please enter a city name' };
  }

  if (trimmed.length < 2) {
    return { valid: false, error: 'City name must be at least 2 characters' };
  }

  if (trimmed.length > 100) {
    return { valid: false, error: 'City name is too long' };
  }

  // Allow letters, spaces, hyphens, apostrophes, and periods
  const cityRegex = /^[a-zA-ZÀ-ÿ\s\-'.]+$/;
  if (!cityRegex.test(trimmed)) {
    return { valid: false, error: 'City name contains invalid characters' };
  }

  return { valid: true };
}
