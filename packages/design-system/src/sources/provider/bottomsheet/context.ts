import { createContext } from 'react';

import type { BottomSheetContextValue } from './types';

export const BottomSheetContext =
  createContext<BottomSheetContextValue | null>(null);
