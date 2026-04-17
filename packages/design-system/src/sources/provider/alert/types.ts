import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

export type AlertChildren =
  | ReactNode
  | ((close: () => void) => ReactNode);

export interface AlertOptions {
  children?: AlertChildren;
  contentStyle?: ViewStyle;
  dismissible?: boolean;
  innerStyle?: ViewStyle;
  isBadge?: boolean;
  message?: ReactNode;
  onClose?: () => void;
  title?: ReactNode;
}

export interface AlertContextValue {
  error: (error: unknown) => void;
  open: (options: AlertOptions) => void;
}

export interface AlertProviderProps {
  children: ReactNode;
}
