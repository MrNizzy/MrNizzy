export type LowPerformanceReason =
  | 'save-data'
  | 'low-memory'
  | 'few-cores'
  | 'slow-frames'
  | 'no-hardware-webgl'
  | 'stored';

export const LOW_MEMORY_MAX_GB = 2;
export const LOW_CORES_MAX = 1;
export const PERFORMANCE_ATTRIBUTE = 'data-perf';
export const PERFORMANCE_LOW = 'low';
// Versioned so a stale value from an older, too-aggressive heuristic is ignored.
export const PERFORMANCE_STORAGE_KEY = 'perf-tier-v2';

export const SLOW_FRAME_START_DELAY_MS = 2000;
export const SLOW_FRAME_WARMUP = 30;
export const SLOW_FRAME_SAMPLE = 90;
export const SLOW_FRAME_SECONDS = 0.04;
export const STALL_FRAME_SECONDS = 0.25;

export interface PerformanceSignals {
  readonly deviceMemory?: number;
  readonly hardwareConcurrency?: number;
  readonly connection?: { readonly saveData?: boolean };
}

function isUsableAtMost(value: number | undefined, limit: number): boolean {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 && value <= limit;
}

/**
 * Pure hardware-hint detection. Missing or meaningless values count as unknown,
 * never as low. Touch and small screens are deliberately not hints.
 */
export function detectLowPerformance(
  signals: PerformanceSignals | null | undefined,
): LowPerformanceReason | null {
  if (!signals) return null;
  if (signals.connection?.saveData === true) return 'save-data';
  if (isUsableAtMost(signals.deviceMemory, LOW_MEMORY_MAX_GB)) return 'low-memory';
  if (isUsableAtMost(signals.hardwareConcurrency, LOW_CORES_MAX)) return 'few-cores';
  return null;
}

export function readPerformanceSignals(
  nav: Navigator | null | undefined = typeof navigator === 'undefined' ? null : navigator,
): PerformanceSignals | null {
  if (!nav) return null;
  const candidate = nav as Navigator & PerformanceSignals;
  return {
    deviceMemory: candidate.deviceMemory,
    hardwareConcurrency: candidate.hardwareConcurrency,
    connection: candidate.connection,
  };
}

/**
 * A hardware-backed WebGL2 context is required for the normal glass mode.
 * Software renderers (SwiftShader, llvmpipe) and missing WebGL count as low.
 */
export function hasHardwareWebGL2(doc: Document | null = typeof document === 'undefined' ? null : document): boolean {
  if (!doc) return false;
  try {
    const canvas = doc.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? '')
      : '';
    if (/swiftshader|llvmpipe|software/i.test(renderer)) return false;

    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function trimmedFrameSeconds(
  deltas: readonly number[],
  stallSeconds = STALL_FRAME_SECONDS,
): number[] {
  const valid = deltas.filter(
    (delta) => Number.isFinite(delta) && delta > 0 && delta <= stallSeconds,
  );
  if (valid.length === 0) return [];

  const sorted = [...valid].sort((a, b) => a - b);
  const trim = Math.floor(sorted.length * 0.1);
  return sorted.slice(0, sorted.length - trim);
}

/** Typical frame time from a sample, ignoring stalls and the slowest 10%. */
export function averageTrimmedFrameSeconds(
  deltas: readonly number[],
  stallSeconds = STALL_FRAME_SECONDS,
): number | null {
  const kept = trimmedFrameSeconds(deltas, stallSeconds);
  if (kept.length === 0) return null;
  return kept.reduce((total, delta) => total + delta, 0) / kept.length;
}

export function isSlowFrameSample(deltas: readonly number[]): boolean {
  const kept = trimmedFrameSeconds(deltas);
  if (kept.length === 0) return false;
  const total = kept.reduce((sum, delta) => sum + delta, 0);
  const threshold = SLOW_FRAME_SECONDS * kept.length;
  // A tiny tolerance keeps an exact 40 ms sample (float summation) normal.
  return total - threshold > 1e-9;
}

export function readStoredPerformanceTier(
  storage: Pick<Storage, 'getItem'> | null | undefined = safeSessionStorage(),
): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(PERFORMANCE_STORAGE_KEY) === PERFORMANCE_LOW;
  } catch {
    return false;
  }
}

export function persistPerformanceTier(
  storage: Pick<Storage, 'setItem'> | null | undefined = safeSessionStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(PERFORMANCE_STORAGE_KEY, PERFORMANCE_LOW);
  } catch {
    // The in-memory mode still applies until reload.
  }
}

export function applyPerformanceTier(
  doc: Document | null | undefined = typeof document === 'undefined' ? null : document,
): void {
  doc?.documentElement?.setAttribute(PERFORMANCE_ATTRIBUTE, PERFORMANCE_LOW);
}

function safeSessionStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage;
  } catch {
    return null;
  }
}
