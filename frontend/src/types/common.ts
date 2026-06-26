/**
 * Common Type Definitions
 * 
 * WHY THIS FILE EXISTS:
 * Defines shared, domain-agnostic types used across multiple features.
 */

/** Generic API response wrapper */
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

/** Standardized API error */
export interface ApiError {
  code: string;
  message: string;
  status: number;
  /** Original error for debugging */
  originalError?: unknown;
}

/** App theme mode */
export type ThemeMode = 'light' | 'dark' | 'system';

/** Loading state helper — used for async operations */
export interface LoadingState<T> {
  data: T | null;
  isLoading: boolean;
  error: ApiError | null;
  isRefreshing: boolean;
}

/** Pagination helper */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  hasMore: boolean;
}
