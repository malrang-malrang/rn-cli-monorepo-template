import type { ReactNode } from 'react';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ShowToastParams {
  duration?: number;
  message: string;
  variant?: ToastVariant;
}

export interface ToastOptions {
  duration?: number;
}

export interface ToastContextValue {
  hide: () => void;
  show: (params: ShowToastParams) => void;
}

export interface ToastProviderProps {
  children: ReactNode;
  defaultDuration?: number;
}
