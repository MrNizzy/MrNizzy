import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePerformanceTier } from '../performance/PerformanceTierContext';
import { PerformanceTierProvider } from '../performance/PerformanceTierProvider';
import {
  PERFORMANCE_ATTRIBUTE,
  PERFORMANCE_STORAGE_KEY,
  applyPerformanceTier,
  averageTrimmedFrameSeconds,
  detectLowPerformance,
  hasHardwareWebGL2,
  isSlowFrameSample,
  persistPerformanceTier,
  readStoredPerformanceTier,
} from '../performance/performanceTier';

const originalGetContext = HTMLCanvasElement.prototype.getContext;

function mockWebGL2(renderer = '') {
  const fakeGl = {
    getExtension: (name: string) =>
      name === 'WEBGL_debug_renderer_info' ? { UNMASKED_RENDERER_WEBGL: 1 } : null,
    getParameter: () => renderer,
  } as unknown as WebGL2RenderingContext;

  HTMLCanvasElement.prototype.getContext = vi.fn((contextId: string) =>
    contextId === 'webgl2' ? fakeGl : null,
  ) as typeof HTMLCanvasElement.prototype.getContext;
}

function Probe() {
  const { reason, isLow, markLow } = usePerformanceTier();
  return (
    <div>
      <span data-testid="reason">{reason ?? 'normal'}</span>
      <span data-testid="low">{String(isLow)}</span>
      <button type="button" onClick={() => markLow('slow-frames')}>
        slow
      </button>
      <button type="button" onClick={() => markLow('few-cores')}>
        cores
      </button>
    </div>
  );
}

afterEach(() => {
  HTMLCanvasElement.prototype.getContext = originalGetContext;
  window.sessionStorage.clear();
  document.documentElement.removeAttribute(PERFORMANCE_ATTRIBUTE);
  vi.restoreAllMocks();
});

describe('performance detection', () => {
  it('detects save-data, truly low memory and single-core devices with priority', () => {
    expect(
      detectLowPerformance({
        connection: { saveData: true },
        deviceMemory: 1,
        hardwareConcurrency: 1,
      }),
    ).toBe('save-data');
    expect(detectLowPerformance({ deviceMemory: 2, hardwareConcurrency: 8 })).toBe(
      'low-memory',
    );
    expect(detectLowPerformance({ deviceMemory: 8, hardwareConcurrency: 1 })).toBe(
      'few-cores',
    );
    expect(detectLowPerformance({ deviceMemory: 8, hardwareConcurrency: 4 })).toBeNull();
  });

  it('does not flag common 4 GB or 2-core environments as low', () => {
    expect(detectLowPerformance({ deviceMemory: 4, hardwareConcurrency: 4 })).toBeNull();
    expect(detectLowPerformance({ deviceMemory: 8, hardwareConcurrency: 2 })).toBeNull();
  });

  it('treats missing or meaningless hints as unknown', () => {
    expect(detectLowPerformance(null)).toBeNull();
    expect(detectLowPerformance({})).toBeNull();
    expect(
      detectLowPerformance({ deviceMemory: 0, hardwareConcurrency: Number.NaN }),
    ).toBeNull();
    expect(detectLowPerformance({ deviceMemory: 8, hardwareConcurrency: 3 })).toBeNull();
  });

  it('requires hardware WebGL2', () => {
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as typeof HTMLCanvasElement.prototype.getContext;
    expect(hasHardwareWebGL2()).toBe(false);

    mockWebGL2('Google SwiftShader');
    expect(hasHardwareWebGL2()).toBe(false);

    mockWebGL2('ANGLE (NVIDIA GeForce RTX 3060)');
    expect(hasHardwareWebGL2()).toBe(true);
  });

  it('treats exactly 40 ms as normal and slower than 40 ms as slow', () => {
    const at40 = Array.from({ length: 100 }, () => 0.04);
    const over40 = Array.from({ length: 100 }, () => 0.0401);

    expect(averageTrimmedFrameSeconds(at40)).toBeCloseTo(0.04, 6);
    expect(isSlowFrameSample(at40)).toBe(false);
    expect(isSlowFrameSample(over40)).toBe(true);
  });

  it('treats a 30fps cap as normal but slower frames as low performance', () => {
    const capped30 = Array.from({ length: 60 }, () => 1 / 30);
    const slow22 = Array.from({ length: 60 }, () => 1 / 22);

    expect(averageTrimmedFrameSeconds(capped30)).toBeLessThanOrEqual(0.04);
    expect(isSlowFrameSample(capped30)).toBe(false);
    expect(isSlowFrameSample(slow22)).toBe(true);
    expect(averageTrimmedFrameSeconds([])).toBeNull();
  });

  it('ignores stalls and trims the slowest frames', () => {
    const deltas = [...Array.from({ length: 18 }, () => 0.03), 0.5];
    expect(averageTrimmedFrameSeconds(deltas)).toBeCloseTo(0.03, 3);
    expect(isSlowFrameSample([0.03, 0.5, Number.NaN, -1])).toBe(false);
  });

  it('reads and persists the session tier safely', () => {
    const memory = new Map<string, string>();
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    };
    expect(readStoredPerformanceTier(storage)).toBe(false);
    persistPerformanceTier(storage);
    expect(memory.get(PERFORMANCE_STORAGE_KEY)).toBe('low');
    expect(readStoredPerformanceTier(storage)).toBe(true);

    const throwing = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(readStoredPerformanceTier(throwing)).toBe(false);
    expect(() => persistPerformanceTier(throwing)).not.toThrow();

    applyPerformanceTier();
    expect(document.documentElement.getAttribute(PERFORMANCE_ATTRIBUTE)).toBe('low');
  });
});

describe('PerformanceTierProvider', () => {
  it('restores a stored low session before rendering glass', () => {
    window.sessionStorage.setItem(PERFORMANCE_STORAGE_KEY, 'low');
    render(
      <PerformanceTierProvider>
        <Probe />
      </PerformanceTierProvider>,
    );

    expect(document.documentElement.getAttribute(PERFORMANCE_ATTRIBUTE)).toBe('low');
    expect(screen.getByTestId('reason')).toHaveTextContent('stored');
    expect(screen.getByTestId('low')).toHaveTextContent('true');
  });

  it('ignores a stale legacy perf-tier session value', () => {
    mockWebGL2('ANGLE (NVIDIA)');
    window.sessionStorage.setItem('perf-tier', 'low');
    render(
      <PerformanceTierProvider>
        <Probe />
      </PerformanceTierProvider>,
    );

    expect(document.documentElement.hasAttribute(PERFORMANCE_ATTRIBUTE)).toBe(false);
    expect(screen.getByTestId('low')).toHaveTextContent('false');
  });

  it('marks low performance at runtime and keeps the first reason', () => {
    mockWebGL2('ANGLE (NVIDIA)');
    render(
      <PerformanceTierProvider>
        <Probe />
      </PerformanceTierProvider>,
    );

    expect(screen.getByTestId('low')).toHaveTextContent('false');
    expect(document.documentElement.hasAttribute(PERFORMANCE_ATTRIBUTE)).toBe(false);

    fireEvent.click(screen.getByRole('button', { name: 'slow' }));
    expect(document.documentElement.getAttribute(PERFORMANCE_ATTRIBUTE)).toBe('low');
    expect(window.sessionStorage.getItem(PERFORMANCE_STORAGE_KEY)).toBe('low');
    expect(screen.getByTestId('reason')).toHaveTextContent('slow-frames');

    fireEvent.click(screen.getByRole('button', { name: 'cores' }));
    expect(screen.getByTestId('reason')).toHaveTextContent('slow-frames');
  });
});
