/**
 * Toast Provider — Context-based toast notification system
 * 
 * WHY THIS FILE EXISTS:
 * Provides a global showToast() function via React Context.
 * Any component can trigger a toast without prop drilling.
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Toast, type ToastType } from './Toast';

interface ToastData {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  /** Show a toast notification */
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

let toastCounter = 0;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastData | null>(null);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    toastCounter += 1;
    setToast({ id: toastCounter, message, type });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          visible={true}
          onDismiss={dismissToast}
        />
      )}
    </ToastContext.Provider>
  );
}

/**
 * Hook to access the toast notification system.
 * 
 * @example
 * const { showToast } = useToast();
 * showToast('City added to favorites!', 'success');
 */
export function useToast(): ToastContextType {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
