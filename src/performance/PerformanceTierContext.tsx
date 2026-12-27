import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  SLOW_FRAME_SAMPLE,
  SLOW_FRAME_START_DELAY_MS,
  SLOW_FRAME_WARMUP,
  applyPerformanceTier,
  averageTrimmedFrameSeconds,
  detectLowPerformance,
  hasHardwareWebGL2,
  isSlowFrameSample,
  persistPerformanceTier,
  readPerformanceSignals,
  readStoredPerformanceTier,
  type LowPerformanceReason,
} from './performanceTier';

interface PerformanceTierContextValue {
  reason: LowPerformanceReason | null;
  isLow: boolean;
  markLow: (reason: LowPerformanceReason) => void;
}

const PerformanceTierContext = createContext<PerformanceTierContextValue | null>(null);

function detectInitialReason(): LowPerformanceReason | null {
  if (readStoredPerformanceTier()) return 'stored';

  const hint = detectLowPerformance(readPerformanceSignals());
  if (hint) return hint;
  if (!hasHardwareWebGL2()) return 'no-hardware-webgl';
  return null;
}

export function PerformanceTierProvider({ children }: { children: ReactNode }) {
  const [reason, setReason] = useState<LowPerformanceReason | null>(() => {
    const initial = detectInitialReason();
    if (initial) {
      applyPerformanceTier();
      if (initial !== 'stored') persistPerformanceTier();
    }
    return initial;
  });
  const reasonRef = useRef(reason);
  reasonRef.current = reason;

  const markLow = useCallback((nextReason: LowPerformanceReason) => {
    if (reasonRef.current !== null) return;
    reasonRef.current = nextReason;
    setReason(nextReason);
    applyPerformanceTier();
    if (nextReason !== 'stored') persistPerformanceTier();
  }, []);

  useEffect(() => {
    if (reason !== null || typeof window === 'undefined') return;

    let rafId = 0;
    let delayId = 0;
    let last = 0;
    let warmup = 0;
    let samples: number[] = [];
    let active = true;

    const tick = (now: number) => {
      if (!active) return;
      if (document.visibilityState === 'hidden') {
        last = 0;
        warmup = 0;
        samples = [];
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (last === 0) {
        last = now;
      } else {
        const delta = (now - last) / 1000;
        last = now;
        if (delta > 0.25) {
          warmup = 0;
          samples = [];
        } else if (warmup < SLOW_FRAME_WARMUP) {
          warmup += 1;
        } else {
          samples.push(delta);
          if (samples.length >= SLOW_FRAME_SAMPLE) {
            const slow = isSlowFrameSample(samples);
            const average = averageTrimmedFrameSeconds(samples);
            active = false;
            if (slow && average !== null) markLow('slow-frames');
            return;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') last = 0;
    };

    // Wait for fonts, images and the intro animations before sampling frames.
    delayId = window.setTimeout(() => {
      if (active) rafId = window.requestAnimationFrame(tick);
    }, SLOW_FRAME_START_DELAY_MS);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      active = false;
      window.clearTimeout(delayId);
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reason, markLow]);

  const value = useMemo<PerformanceTierContextValue>(
    () => ({ reason, isLow: reason !== null, markLow }),
    [reason, markLow],
  );

  return (
    <PerformanceTierContext.Provider value={value}>
      {children}
    </PerformanceTierContext.Provider>
  );
}

export function usePerformanceTier(): PerformanceTierContextValue {
  const context = useContext(PerformanceTierContext);
  if (!context) {
    throw new Error('usePerformanceTier must be used inside PerformanceTierProvider');
  }
  return context;
}
