import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export type GlyphLotteryTrigger = 'view' | 'mount' | 'manual';

export interface GlyphLotteryProps {
  text: string;
  color?: string;
  accentColor?: string;
  spinSpeed?: number;
  duration?: number;
  stagger?: number;
  brake?: number;
  bounce?: number;
  blur?: number;
  fade?: number;
  flash?: number;
  trigger?: GlyphLotteryTrigger;
  clickToSpin?: boolean;
  fontSize?: string | number;
  fontWeight?: string | number;
  letterSpacing?: string | number;
  lineHeight?: string | number;
  align?: 'left' | 'center' | 'right';
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  onComplete?: () => void;
}

const CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789#%+@';
const LAND_DURATION = 0.24;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const pseudoRandom = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const toCssLength = (value: string | number | undefined, fallback: string) => {
  if (value === undefined) return fallback;
  return typeof value === 'number' ? `${value}px` : value;
};

const toLineHeightNumber = (value: string | number | undefined) => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 1.25;
  if (typeof value === 'string') {
    const parsed = Number.parseFloat(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 1.25;
};

export function GlyphLottery({
  text,
  color = 'var(--ds-fg)',
  accentColor = 'var(--ds-accent)',
  spinSpeed = 18,
  duration = 0.5,
  stagger = 0.06,
  brake = 0.5,
  bounce = 0.45,
  blur = 0.6,
  fade = 0.7,
  flash = 0.6,
  trigger = 'view',
  clickToSpin = true,
  fontSize,
  fontWeight = 700,
  letterSpacing = '0.04em',
  lineHeight = 1.25,
  align = 'left',
  className,
  style,
  ariaLabel,
  onComplete,
}: GlyphLotteryProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const chars = useMemo(() => Array.from(text), [text]);
  const targetChars = useMemo(() => chars.filter((char) => char !== ' '), [chars]);
  const [spinSignal, setSpinSignal] = useState(0);
  const [hasBeenVisible, setHasBeenVisible] = useState(trigger !== 'view');

  const rootRef = useRef<HTMLSpanElement | null>(null);
  const glyphRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const columnRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const displayedRef = useRef<string[]>([]);
  const lastSpinSignalRef = useRef(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (trigger !== 'view') {
      setHasBeenVisible(true);
      return;
    }

    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setHasBeenVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasBeenVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger]);

  useLayoutEffect(() => {
    const target = targetChars;
    const count = target.length;
    const currentGlyphs = glyphRefs.current;
    const currentColumns = columnRefs.current;

    const clearSpinVisual = (
      glyphEl: HTMLSpanElement,
      columnEl: HTMLSpanElement | null,
    ) => {
      glyphEl.style.transform = '';
      glyphEl.style.filter = '';
      glyphEl.style.opacity = '';
      glyphEl.style.color = '';
      columnEl?.classList.remove('is-spinning', 'is-landing');
    };

    const isUserSpin = spinSignal > lastSpinSignalRef.current;
    lastSpinSignalRef.current = spinSignal;

    const autoSpin =
      trigger === 'mount' ? true : trigger === 'view' ? hasBeenVisible : false;
    const shouldSpin = !prefersReducedMotion && (autoSpin || isUserSpin);

    if (prefersReducedMotion || !shouldSpin) {
      for (let i = 0; i < count; i += 1) {
        const glyphEl = currentGlyphs[i];
        if (!glyphEl) continue;
        glyphEl.textContent = target[i];
        displayedRef.current[i] = target[i];
        clearSpinVisual(glyphEl, currentColumns[i] ?? null);
      }
      return;
    }

    for (let i = 0; i < count; i += 1) {
      const glyphEl = currentGlyphs[i];
      if (!glyphEl) continue;
      if (!glyphEl.textContent) {
        glyphEl.textContent = displayedRef.current[i] ?? target[i];
      }
      glyphEl.style.color = '';
      glyphEl.style.opacity = '';
    }

    const speed = Math.max(1, spinSpeed);
    const durationValue = Math.max(0, duration);
    const staggerValue = Math.max(0, stagger);
    const brakeValue = clamp(brake, 0, 1);
    const bounceValue = clamp(bounce, 0, 1);
    const blurValue = clamp(blur, 0, 2);
    const flashDuration = 0.16 * clamp(flash, 0, 1);
    const brakingExponent = 1 + brakeValue * 3;
    const lockLead = Math.min(0.085, Math.max(0.03, 2.5 / speed));

    const stopTimes = target.map((_, index) => durationValue + index * staggerValue);
    const maxStop = stopTimes.length > 0 ? stopTimes[stopTimes.length - 1] : 0;
    const endTime = maxStop + Math.max(LAND_DURATION, flashDuration) + 0.02;
    const startTime = performance.now();

    let rafId = 0;
    let cancelled = false;

    const frame = (now: number) => {
      if (cancelled) return;
      const elapsed = (now - startTime) / 1000;

      for (let i = 0; i < count; i += 1) {
        const glyphEl = currentGlyphs[i];
        if (!glyphEl) continue;
        const columnEl = currentColumns[i] ?? null;
        const targetChar = target[i];
        const stopAt = stopTimes[i];

        if (elapsed < stopAt) {
          columnEl?.classList.add('is-spinning');
          columnEl?.classList.remove('is-landing');

          const progress = stopAt > 0 ? clamp(elapsed / stopAt, 0, 1) : 1;
          const eased = 1 - Math.pow(1 - progress, brakingExponent);
          const totalSteps = Math.max(1, speed * stopAt);
          const step = Math.floor(eased * totalSteps);
          const remaining = stopAt - elapsed;

          let nextChar: string;
          if (remaining <= lockLead) {
            nextChar = targetChar;
          } else {
            const seed = i * 131.17 + step * 17.31;
            const picked =
              CHARSET[Math.floor(pseudoRandom(seed) * CHARSET.length)] ?? targetChar;
            nextChar = picked === ' ' ? targetChar : picked;
          }

          if (glyphEl.textContent !== nextChar) {
            glyphEl.textContent = nextChar;
            displayedRef.current[i] = nextChar;
          }

          const velocity = Math.pow(1 - progress, 0.6);
          const offsetEm =
            Math.sin((elapsed * 22 + i * 1.7) * Math.PI) *
            0.035 *
            (0.35 + velocity);
          glyphEl.style.transform = `translate3d(0, ${offsetEm.toFixed(3)}em, 0)`;

          const blurPx = blurValue * (0.5 + velocity * 0.9) * 1.4;
          glyphEl.style.filter =
            blurPx > 0.01 ? `blur(${blurPx.toFixed(2)}px)` : '';
          glyphEl.style.opacity = blurValue > 0 ? '0.94' : '';
          glyphEl.style.color = '';
          continue;
        }

        const land = elapsed - stopAt;
        if (glyphEl.textContent !== targetChar) {
          glyphEl.textContent = targetChar;
          displayedRef.current[i] = targetChar;
        }

        columnEl?.classList.remove('is-spinning');
        columnEl?.classList.toggle('is-landing', land < LAND_DURATION);

        if (land < LAND_DURATION) {
          const landing = clamp(land / LAND_DURATION, 0, 1);
          const offsetEm =
            bounceValue *
            0.16 *
            Math.exp(-5 * landing) *
            Math.sin(landing * Math.PI * 2);
          glyphEl.style.transform = `translate3d(0, ${offsetEm.toFixed(3)}em, 0)`;
          const blurPx = blurValue * 0.7 * (1 - landing);
          glyphEl.style.filter =
            blurPx > 0.01 ? `blur(${blurPx.toFixed(2)}px)` : '';
        } else {
          glyphEl.style.transform = '';
          glyphEl.style.filter = '';
        }

        glyphEl.style.opacity = '';
        glyphEl.style.color =
          flashDuration > 0 && land < flashDuration ? accentColor : '';
      }

      if (elapsed >= endTime) {
        for (let i = 0; i < count; i += 1) {
          const glyphEl = currentGlyphs[i];
          if (!glyphEl) continue;
          glyphEl.textContent = target[i];
          displayedRef.current[i] = target[i];
          clearSpinVisual(glyphEl, currentColumns[i] ?? null);
        }
        onCompleteRef.current?.();
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [
    targetChars,
    trigger,
    hasBeenVisible,
    spinSignal,
    prefersReducedMotion,
    spinSpeed,
    duration,
    stagger,
    brake,
    bounce,
    blur,
    flash,
    accentColor,
  ]);

  const handleActivate = () => {
    if (!clickToSpin) return;
    setSpinSignal((value) => value + 1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (!clickToSpin) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleActivate();
    }
  };

  const fadeStop = `${clamp(fade, 0, 1) * 26}%`;
  const lineHeightValue = toLineHeightNumber(lineHeight);
  const rootStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent:
      align === 'center'
        ? 'center'
        : align === 'right'
          ? 'flex-end'
          : 'flex-start',
    gap: toCssLength(letterSpacing, '0.04em'),
    maxWidth: '100%',
    margin: 0,
    padding: 0,
    border: 0,
    background: 'none',
    fontFamily:
      "'SFMono-Regular', 'Cascadia Code', 'Roboto Mono', 'Liberation Mono', Menlo, monospace",
    fontSize: toCssLength(fontSize, 'clamp(0.62rem, 2.7vw, 0.82rem)'),
    fontWeight,
    lineHeight,
    letterSpacing: 0,
    fontVariantNumeric: 'tabular-nums',
    color,
    whiteSpace: 'nowrap',
    userSelect: clickToSpin ? 'none' : undefined,
    cursor: clickToSpin ? 'pointer' : undefined,
    '--gl-fade-stop': fadeStop,
    ...style,
  } as CSSProperties;

  let glyphIndex = -1;

  return (
    <span
      ref={rootRef}
      role="img"
      aria-label={ariaLabel ?? text}
      tabIndex={clickToSpin ? 0 : undefined}
      onClick={clickToSpin ? handleActivate : undefined}
      onKeyDown={clickToSpin ? handleKeyDown : undefined}
      className={`glyph-lottery${clickToSpin ? ' glyph-lottery--clickable' : ''}${
        className ? ` ${className}` : ''
      }`}
      style={rootStyle}
    >
      {chars.map((char, index) => {
        if (char === ' ') {
          return (
            <span
              key={`space-${index}`}
              className="glyph-lottery__space"
              aria-hidden="true"
            />
          );
        }

        glyphIndex += 1;
        const columnIndex = glyphIndex;

        return (
          <span
            key={`glyph-${columnIndex}`}
            ref={(node) => {
              columnRefs.current[columnIndex] = node;
            }}
            className="glyph-lottery__col"
            aria-hidden="true"
            style={{ height: `${lineHeightValue}em` }}
          >
            <span
              ref={(node) => {
                glyphRefs.current[columnIndex] = node;
              }}
              className="glyph-lottery__glyph"
            />
          </span>
        );
      })}
    </span>
  );
}

export default GlyphLottery;
