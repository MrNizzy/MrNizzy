import type { ReactNode } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AmbientBackground } from '../components/AmbientBackground';
import { LanguageProvider } from '../i18n';
import { PerformanceTierProvider } from '../performance/PerformanceTierProvider';
import {
  PERFORMANCE_ATTRIBUTE,
  PERFORMANCE_STORAGE_KEY,
} from '../performance/performanceTier';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ThemeProvider } from '../theme/ThemeProvider';

const mocks = vi.hoisted(() => ({ ditherRendered: 0, fluidRendered: 0 }));

vi.mock('../components/reactbits/Dither', () => ({
  default: () => {
    mocks.ditherRendered += 1;
    return <div data-testid="dither" />;
  },
}));

vi.mock('../components/reactbits/FluidGlass', () => ({
  default: () => {
    mocks.fluidRendered += 1;
    return <div data-testid="fluid-glass" />;
  },
}));

const originalGetContext = HTMLCanvasElement.prototype.getContext;

function mockHardwareWebGL() {
  HTMLCanvasElement.prototype.getContext = vi.fn((contextId: string) =>
    contextId === 'webgl2'
      ? ({
          getExtension: () => null,
          getParameter: () => '',
        } as unknown as WebGL2RenderingContext)
      : null,
  ) as typeof HTMLCanvasElement.prototype.getContext;
}

function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <PerformanceTierProvider>
          <MemoryRouter>{children}</MemoryRouter>
        </PerformanceTierProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

afterEach(() => {
  cleanup();
  HTMLCanvasElement.prototype.getContext = originalGetContext;
  window.sessionStorage.clear();
  window.localStorage.clear();
  document.documentElement.removeAttribute(PERFORMANCE_ATTRIBUTE);
  mocks.ditherRendered = 0;
  mocks.fluidRendered = 0;
});

describe('low-performance UI integration', () => {
  it('does not mount Dither when low performance is stored', () => {
    window.sessionStorage.setItem(PERFORMANCE_STORAGE_KEY, 'low');
    render(
      <ThemeProvider>
        <PerformanceTierProvider>
          <AmbientBackground />
        </PerformanceTierProvider>
      </ThemeProvider>,
    );

    expect(document.documentElement.getAttribute(PERFORMANCE_ATTRIBUTE)).toBe('low');
    expect(mocks.ditherRendered).toBe(0);
    expect(screen.queryByTestId('dither')).toBeNull();
  });

  it('mounts Dither when performance is normal', () => {
    mockHardwareWebGL();
    render(
      <LanguageProvider>
        <ThemeProvider>
          <PerformanceTierProvider>
            <AmbientBackground />
          </PerformanceTierProvider>
        </ThemeProvider>
      </LanguageProvider>,
    );

    expect(mocks.ditherRendered).toBe(1);
    expect(screen.getByTestId('dither')).toBeInTheDocument();
  });

  it('falls back instead of mounting FluidGlass on 404 when low', () => {
    window.sessionStorage.setItem(PERFORMANCE_STORAGE_KEY, 'low');
    render(
      <Providers>
        <NotFoundPage />
      </Providers>,
    );

    expect(mocks.fluidRendered).toBe(0);
    expect(screen.queryByTestId('fluid-glass')).toBeNull();
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });

  it('mounts FluidGlass on 404 when performance is normal', () => {
    mockHardwareWebGL();
    render(
      <Providers>
        <NotFoundPage />
      </Providers>,
    );

    expect(mocks.fluidRendered).toBe(1);
    expect(screen.getByTestId('fluid-glass')).toBeInTheDocument();
  });
});
