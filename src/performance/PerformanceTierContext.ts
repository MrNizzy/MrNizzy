import { createContext, useContext } from 'react';
import type { LowPerformanceReason } from './performanceTier';

export interface PerformanceTierContextValue {
  reason: LowPerformanceReason | null;
  isLow: boolean;
  markLow: (reason: LowPerformanceReason) => void;
}

export const PerformanceTierContext =
  createContext<PerformanceTierContextValue | null>(null);

export function usePerformanceTier(): PerformanceTierContextValue {
  const context = useContext(PerformanceTierContext);
  if (!context) {
    throw new Error('usePerformanceTier must be used inside PerformanceTierProvider');
  }
  return context;
}
