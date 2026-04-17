import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface BottomSheetOpenOptions {
  backgroundStyle?: StyleProp<ViewStyle>;
  children: ReactNode | (() => ReactNode);
  enablePanDownToClose?: boolean;
  header?: ReactNode;
  onDismiss?: () => void;
}

export interface BottomSheetContextValue {
  close: () => void;
  isOpen: boolean;
  open: (options: BottomSheetOpenOptions) => void;
}

export interface BottomSheetProviderProps {
  children: ReactNode;
}
