// React Bits — Staggered Menu, MIT + Commons Clause, Copyright (c) 2026 David Haz
// Vendored from https://reactbits.dev. See ./LICENSE.md.
'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Link, useLocation } from 'react-router-dom';
import { LanguageToggle, localized, useI18n } from '../../i18n';
import { ThemeSelector } from '../../theme/ThemeSelector';
import { SearchIcon } from '../Icons';

const SM_COPY = {
  header: localized(
    'Main navigation header',
    'Encabezado de navegación principal',
  ),
  logoHome: localized('MrNizzy, home', 'MrNizzy, inicio'),
  openMenu: localized('Open menu', 'Abrir menú'),
  closeMenu: localized('Close menu', 'Cerrar menú'),
  search: localized('Search', 'Buscar'),
  menu: localized('Menu', 'Menú'),
  close: localized('Close', 'Cerrar'),
  noItems: localized('No items', 'Sin elementos'),
  socials: localized('Social links', 'Enlaces sociales'),
  socialsTitle: localized('Socials', 'Redes sociales'),
  navigation: localized('Navigation', 'Navegación'),
  preferences: localized('Preferences', 'Preferencias'),
  theme: localized('Theme', 'Tema'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
};

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}
export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}
export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: readonly StaggeredMenuItem[];
  socialItems?: readonly StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string;
  logoText?: string;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  isFixed: boolean;
  changeMenuColorOnOpen?: boolean;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
  onSearch?: () => void;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const resetClosedPanelContent = (panel: HTMLElement) => {
  const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
  if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });

  const numberEls = Array.from(
    panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')
  ) as HTMLElement[];
  if (numberEls.length) gsap.set(numberEls, { ['--sm-num-opacity' as any]: 0 });

  const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
  const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];
  if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
  if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });
};

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = 'right',
  colors = ['#B497CF', '#5227FF'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logoUrl = '/src/assets/logos/reactbits-gh-white.svg',
  logoText = '',
  menuButtonColor = '#fff',
  openMenuButtonColor = '#fff',
  changeMenuColorOnOpen = true,
  accentColor = '#5227FF',
  isFixed = false,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose,
  onSearch
}: StaggeredMenuProps) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useI18n();
  const menuLabel = t(SM_COPY.menu);
  const closeLabel = t(SM_COPY.close);
  const openRef = useRef(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const headerActionsRef = useRef<HTMLDivElement | null>(null);

  const plusHRef = useRef<HTMLSpanElement | null>(null);
  const plusVRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const textInnerRef = useRef<HTMLSpanElement | null>(null);
  const textWrapRef = useRef<HTMLSpanElement | null>(null);
  const measureRef = useRef<HTMLSpanElement | null>(null);
  const [textLines, setTextLines] = useState<string[]>(() => [
    menuLabel,
    closeLabel,
  ]);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);

  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const busyRef = useRef(false);

  const itemEntranceTweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;

      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;

      if (!panel || !plusH || !plusV || !icon || !textInner) return;

      let preLayers: HTMLElement[] = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[];
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
      if (preContainer) {
        gsap.set(preContainer, { xPercent: 0, opacity: 1 });
      }

      gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
      gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });

      gsap.set(textInner, { yPercent: 0 });
    });
    return () => ctx.revert();
  }, [position]);

  useEffect(() => {
    return () => {
      openTlRef.current?.kill();
      closeTweenRef.current?.kill();
      spinTweenRef.current?.kill();
      textCycleAnimRef.current?.kill();
      colorTweenRef.current?.kill();
      itemEntranceTweenRef.current?.kill();
    };
  }, []);

  useLayoutEffect(() => {
    const measure = measureRef.current;
    const wrap = textWrapRef.current;
    if (!measure || !wrap) return;

    const updateWidth = () => {
      const width = Math.ceil(measure.getBoundingClientRect().width);
      if (width > 0) wrap.style.setProperty('--sm-toggle-width', `${width}px`);
    };

    updateWidth();
    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(updateWidth);
    observer.observe(measure);
    return () => observer.disconnect();
  }, [menuLabel, closeLabel]);

  useEffect(() => {
    setTextLines(openRef.current ? [closeLabel] : [menuLabel, closeLabel]);
    textCycleAnimRef.current?.kill();
    textCycleAnimRef.current = null;
    if (textInnerRef.current) gsap.set(textInnerRef.current, { yPercent: 0 });
  }, [menuLabel, closeLabel]);

  useEffect(() => {
    const updateScrolled = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrolled);
    };
  }, []);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }
    itemEntranceTweenRef.current?.kill();

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
    const numberEls = Array.from(
      panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')
    ) as HTMLElement[];
    const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];

    const offscreen = position === 'left' ? -100 : 100;
    const layerStates = layers.map(el => ({ el, start: offscreen }));
    const panelStart = offscreen;

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numberEls.length) gsap.set(numberEls, { ['--sm-num-opacity' as any]: 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07);
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStartRatio = 0.15;
      const itemsStart = panelInsertTime + panelDuration * itemsStartRatio;

      tl.to(
        itemEls,
        { yPercent: 0, rotate: 0, duration: 1, ease: 'power4.out', stagger: { each: 0.1, from: 'start' } },
        itemsStart
      );

      if (numberEls.length) {
        tl.to(
          numberEls,
          { duration: 0.6, ease: 'power2.out', ['--sm-num-opacity' as any]: 1, stagger: { each: 0.08, from: 'start' } },
          itemsStart + 0.1
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;

      if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.5, ease: 'power2.out' }, socialsStart);
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: { each: 0.08, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity' });
            }
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    if (prefersReducedMotion()) {
      openTlRef.current?.kill();
      openTlRef.current = null;
      closeTweenRef.current?.kill();
      closeTweenRef.current = null;
      itemEntranceTweenRef.current?.kill();

      const panel = panelRef.current;
      const layers = preLayerElsRef.current;
      if (panel) {
        gsap.set([...layers, panel], { xPercent: 0, opacity: 1 });
        const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
        if (itemEls.length) gsap.set(itemEls, { yPercent: 0, rotate: 0 });

        const numberEls = Array.from(
          panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')
        ) as HTMLElement[];
        if (numberEls.length) gsap.set(numberEls, { ['--sm-num-opacity' as any]: 1 });

        const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
        if (socialTitle) gsap.set(socialTitle, { opacity: 1 });

        const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];
        if (socialLinks.length) {
          gsap.set(socialLinks, { y: 0, opacity: 1 });
          gsap.set(socialLinks, { clearProps: 'opacity' });
        }
      }
      busyRef.current = false;
      return;
    }

    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    itemEntranceTweenRef.current?.kill();

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const offscreen = position === 'left' ? -100 : 100;

    if (prefersReducedMotion()) {
      closeTweenRef.current?.kill();
      closeTweenRef.current = null;
      gsap.set([...layers, panel], { xPercent: offscreen });
      resetClosedPanelContent(panel);
      busyRef.current = false;
      return;
    }

    const all: HTMLElement[] = [...layers, panel];
    closeTweenRef.current?.kill();

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.32,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        resetClosedPanelContent(panel);
        busyRef.current = false;
      }
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    const h = plusHRef.current;
    const v = plusVRef.current;
    if (!icon || !h || !v) return;

    spinTweenRef.current?.kill();
    spinTweenRef.current = null;

    if (prefersReducedMotion()) {
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      gsap.set(h, { rotate: opening ? 45 : 0 });
      gsap.set(v, { rotate: opening ? -45 : 90 });
      return;
    }

    if (opening) {
      // ensure container never rotates
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to(h, { rotate: 45, duration: 0.5 }, 0)
        .to(v, { rotate: -45, duration: 0.5 }, 0);
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power3.inOut' } })
        .to(h, { rotate: 0, duration: 0.35 }, 0)
        .to(v, { rotate: 90, duration: 0.35 }, 0)
        .to(icon, { rotate: 0, duration: 0.001 }, 0);
    }
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      colorTweenRef.current = null;

      if (!changeMenuColorOnOpen) {
        gsap.set(btn, { color: menuButtonColor });
        return;
      }

      const targetColor = opening ? openMenuButtonColor : menuButtonColor;
      if (prefersReducedMotion()) {
        gsap.set(btn, { color: targetColor });
        return;
      }

      colorTweenRef.current = gsap.to(btn, { color: targetColor, delay: 0.18, duration: 0.3, ease: 'power2.out' });
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  React.useEffect(() => {
    if (toggleBtnRef.current) {
      if (changeMenuColorOnOpen) {
        const targetColor = openRef.current ? openMenuButtonColor : menuButtonColor;
        gsap.set(toggleBtnRef.current, { color: targetColor });
      } else {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  const animateText = useCallback((opening: boolean) => {
    const inner = textInnerRef.current;
    if (!inner) return;

    textCycleAnimRef.current?.kill();
    textCycleAnimRef.current = null;

    const currentLabel = opening ? menuLabel : closeLabel;
    const targetLabel = opening ? closeLabel : menuLabel;

    if (prefersReducedMotion()) {
      setTextLines([targetLabel]);
      gsap.set(inner, { yPercent: 0 });
      return;
    }

    const cycles = 3;

    const seq: string[] = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i++) {
      last = last === menuLabel ? closeLabel : menuLabel;
      seq.push(last);
    }
    if (last !== targetLabel) seq.push(targetLabel);
    seq.push(targetLabel);

    setTextLines(seq);
    gsap.set(inner, { yPercent: 0 });

    const lineCount = seq.length;
    const finalShift = ((lineCount - 1) / lineCount) * 100;

    textCycleAnimRef.current = gsap.to(inner, {
      yPercent: -finalShift,
      duration: 0.5 + lineCount * 0.07,
      ease: 'power4.out'
    });
  }, [menuLabel, closeLabel]);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);

    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }

    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText, onMenuOpen, onMenuClose]);

  const closeMenu = useCallback(() => {
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
      animateColor(false);
      animateText(false);
    }
  }, [playClose, animateIcon, animateColor, animateText, onMenuClose]);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, closeMenu]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus({ preventScroll: true });
      }, 80);
      return () => window.clearTimeout(timer);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus({ preventScroll: true });
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!closeOnClickAway || !open) return;

    const handleClickOutside = (event: Event) => {
      const target = event.target as Node;
      const insidePanel = panelRef.current?.contains(target) ?? false;
      const insideActions = headerActionsRef.current?.contains(target) ?? false;

      if (!insidePanel && !insideActions) {
        closeMenu();
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [closeOnClickAway, open, closeMenu]);

  const handleNavigate = useCallback(() => {
    closeMenu();
  }, [closeMenu]);

  return (
    <div
      className={`sm-scope sm-root z-40 ${open ? 'pointer-events-auto' : 'pointer-events-none'} ${
        isFixed ? 'fixed top-0 left-0 w-screen h-screen overflow-hidden' : 'w-full h-full'
      }`}
    >
      <div
        className={
          (className ? className + ' ' : '') + 'staggered-menu-wrapper pointer-events-none relative w-full h-full z-40'
        }
        style={accentColor ? ({ ['--sm-accent' as any]: accentColor } as React.CSSProperties) : undefined}
        data-position={position}
        data-open={open || undefined}
        data-scrolled={scrolled || undefined}
      >
        <div
          ref={preLayersRef}
          className="sm-prelayers absolute top-0 right-0 bottom-0 pointer-events-none z-[5]"
          aria-hidden="true"
        >
          {(() => {
            const raw = colors && colors.length ? colors.slice(0, 4) : ['var(--ds-iris)', 'var(--ds-accent-fill)'];
            let arr = [...raw];
            if (arr.length >= 3) {
              const mid = Math.floor(arr.length / 2);
              arr.splice(mid, 1);
            }
            return arr.map((c, i) => (
              <div
                key={i}
                className="sm-prelayer absolute top-0 right-0 h-full w-full translate-x-0"
                style={{ background: c }}
              />
            ));
          })()}
        </div>

        <div className="sm-scrim pointer-events-none absolute inset-0 z-[4]" aria-hidden="true" />

        <header
          className="staggered-menu-header absolute top-0 left-0 w-full flex items-center justify-between pointer-events-none z-20"
          aria-label={t(SM_COPY.header)}
          aria-hidden={open || undefined}
          inert={open || undefined}
        >
          <Link
            to="/"
            className="sm-logo inline-flex min-h-11 items-center gap-2.5 rounded-full pl-1 pr-3 select-none pointer-events-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={t(SM_COPY.logoHome)}
            onClick={handleNavigate}
          >
            <img
              src={logoUrl || '/mrnizzy-96.webp'}
              alt=""
              className="sm-logo-img block size-8 rounded-full border border-line object-cover"
              draggable={false}
              width={32}
              height={32}
            />
            {logoText ? (
              <span
                className="sm-logo-text font-display text-[1.05rem] font-bold tracking-[-0.02em] text-fg"
                aria-hidden="true"
              >
                {logoText}
              </span>
            ) : null}
          </Link>

          <div
            ref={headerActionsRef}
            className="sm-header-actions flex shrink-0 items-center gap-2 pointer-events-auto"
          >
            {onSearch ? (
              <button
                type="button"
                onClick={onSearch}
                aria-label={t(SM_COPY.search)}
                title={t(SM_COPY.search)}
                className="glass-control hidden size-11 min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent sm:inline-flex"
              >
                <SearchIcon className="size-5" />
              </button>
            ) : null}
            <LanguageToggle />
            <button
              ref={toggleBtnRef}
              className="sm-toggle glass-control relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line px-4 py-2 text-[0.82rem] font-semibold tracking-[0.01em] leading-none text-fg transition-colors cursor-pointer overflow-visible pointer-events-auto focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
              aria-label={open ? t(SM_COPY.closeMenu) : t(SM_COPY.openMenu)}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span
                ref={textWrapRef}
                className="sm-toggle-textWrap relative inline-block h-[1em] overflow-hidden whitespace-nowrap w-[var(--sm-toggle-width,auto)] min-w-[var(--sm-toggle-width,auto)]"
                aria-hidden="true"
              >
                <span ref={textInnerRef} className="sm-toggle-textInner flex flex-col leading-none">
                  {textLines.map((l, i) => (
                    <span className="sm-toggle-line block h-[1em] leading-none" key={i}>
                      {l}
                    </span>
                  ))}
                </span>
              </span>

              <span
                ref={measureRef}
                className="sm-toggle-measure pointer-events-none invisible absolute top-0 left-0 flex w-max flex-col whitespace-nowrap"
                aria-hidden="true"
              >
                <span>{menuLabel}</span>
                <span>{closeLabel}</span>
              </span>

              <span
                ref={iconRef}
                className="sm-icon relative w-4 h-4 shrink-0 inline-flex items-center justify-center [will-change:transform]"
                aria-hidden="true"
              >
                <span
                  ref={plusHRef}
                  className="sm-icon-line absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
                <span
                  ref={plusVRef}
                  className="sm-icon-line sm-icon-line-v absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
              </span>
            </button>
          </div>
        </header>

        <aside
          id="staggered-menu-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t(SM_COPY.navigation)}
          inert={!open}
          className="staggered-menu-panel absolute top-0 right-0 h-full flex flex-col overflow-hidden z-10 pointer-events-auto"
          aria-hidden={!open}
        >
          <div className="sm-panel-top flex items-center justify-between">
            <Link
              to="/"
              className="sm-panel-brand"
              aria-label={t(SM_COPY.logoHome)}
              onClick={handleNavigate}
            >
              <img
                src={logoUrl || '/mrnizzy-96.webp'}
                alt=""
                className="sm-panel-brand-img"
                draggable={false}
                width={32}
                height={32}
              />
              {logoText ? (
                <span className="sm-panel-brand-text" aria-hidden="true">
                  {logoText}
                </span>
              ) : null}
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              className="sm-panel-close"
              aria-label={t(SM_COPY.closeMenu)}
              onClick={closeMenu}
            >
              <span aria-hidden="true">{t(SM_COPY.close)}</span>
              <svg
                className="sm-panel-close-icon"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <path
                  d="M3 3l10 10M13 3L3 13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <div className="sm-panel-scroll">
            <div className="sm-panel-inner flex-1 flex flex-col">
            <div className="sm-panel-heading flex items-center justify-between">
              <span className="sm-panel-eyebrow">{t(SM_COPY.navigation)}</span>
              <span className="sm-panel-pixels" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>
            <ul
              className="sm-panel-list list-none m-0 p-0 flex flex-col"
              role="list"
              data-numbering={displayItemNumbering || undefined}
            >
              {items && items.length ? (
                items.map((it, idx) => {
                  const isActive = location.pathname === it.link;

                  return (
                    <li className="sm-panel-itemWrap relative overflow-hidden" key={it.link}>
                      <Link
                        className="sm-panel-item relative cursor-pointer uppercase no-underline"
                        to={it.link}
                        aria-label={it.ariaLabel}
                        aria-current={isActive ? 'page' : undefined}
                        data-active={isActive || undefined}
                        data-index={idx + 1}
                        onClick={handleNavigate}
                      >
                        <span className="sm-panel-index" aria-hidden="true">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="sm-panel-itemLabel [transform-origin:50%_100%] will-change-transform">
                          {it.label}
                        </span>
                        <span className="sm-panel-itemMarker" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })
              ) : (
                <li className="sm-panel-itemWrap relative overflow-hidden" aria-hidden="true">
                  <span className="sm-panel-item relative cursor-pointer uppercase no-underline">
                    <span className="sm-panel-itemLabel [transform-origin:50%_100%] will-change-transform">
                      {t(SM_COPY.noItems)}
                    </span>
                  </span>
                </li>
              )}
            </ul>

            <div className="sm-panel-footer mt-auto">
              {displaySocials && socialItems && socialItems.length > 0 && (
                <div className="sm-socials" aria-label={t(SM_COPY.socials)}>
                  <h3 className="sm-socials-title">{t(SM_COPY.socialsTitle)}</h3>
                  <ul
                    className="sm-socials-list list-none m-0 p-0 flex flex-row items-center flex-wrap"
                    role="list"
                  >
                    {socialItems.map((s) => (
                      <li key={s.link} className="sm-socials-item">
                        <a
                          href={s.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sm-socials-link no-underline"
                        >
                          {s.label}
                          <span className="sm-socials-arrow" aria-hidden="true">
                            ↗
                          </span>
                          <span className="sr-only">{t(SM_COPY.opensNewTab)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="sm-panel-prefs">
                <div className="sm-prefs-head flex items-center justify-between">
                  <span className="sm-panel-meta">{t(SM_COPY.preferences)}</span>
                  <LanguageToggle />
                </div>
                <div className="sm-panel-theme flex flex-col">
                  <span className="sm-panel-meta">{t(SM_COPY.theme)}</span>
                  <ThemeSelector />
                </div>
              </div>
            </div>
          </div>
          </div>
        </aside>
      </div>

      <style>{`
.sm-scope .staggered-menu-wrapper { position: relative; width: 100%; height: 100%; z-index: 40; pointer-events: none; }
.sm-scope.sm-root { height: 100vh; height: 100dvh; }
.sm-scope .staggered-menu-header { position: absolute; top: 0; left: 0; width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: calc(0.85rem + env(safe-area-inset-top, 0px)) 1rem 0.85rem; background-color: transparent; border-bottom: 1px solid transparent; box-shadow: none; pointer-events: none; z-index: 20; transition: background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease, backdrop-filter 200ms ease, -webkit-backdrop-filter 200ms ease; }
.sm-scope .sm-header-actions { display: flex; flex: none; align-items: center; gap: 0.5rem; pointer-events: auto; }
@media (min-width: 640px) {
  .sm-scope .staggered-menu-header { padding: calc(1.1rem + env(safe-area-inset-top, 0px)) 2rem 1.1rem; }
}
@media (max-width: 420px) {
  .sm-scope .staggered-menu-header { gap: 0.5rem; padding: calc(0.75rem + env(safe-area-inset-top, 0px)) 0.75rem 0.75rem; }
  .sm-scope .sm-logo { gap: 0.5rem; padding-left: 0.25rem; padding-right: 0.25rem; }
  .sm-scope .sm-logo-text { font-size: 0.98rem; }
  .sm-scope .sm-header-actions { gap: 0.375rem; }
  .sm-scope .sm-toggle { gap: 0.5rem; padding: 0.5rem 0.7rem; font-size: 0.78rem; }
}
.sm-scope .staggered-menu-wrapper[data-scrolled]:not([data-open]) .staggered-menu-header { background-color: var(--ds-glass-bar-bg); -webkit-backdrop-filter: var(--glass-blur-panel); backdrop-filter: var(--glass-blur-panel); border-bottom-color: var(--ds-line); box-shadow: var(--ds-glass-bar-shadow); }
.sm-scope .staggered-menu-wrapper[data-open] .staggered-menu-header { display: none; }
.sm-scope .staggered-menu-header > * { pointer-events: auto; }
.sm-scope .sm-logo { display: inline-flex; align-items: center; gap: 0.625rem; min-height: 2.75rem; padding-left: 0.25rem; padding-right: 0.75rem; user-select: none; pointer-events: auto; color: var(--ds-fg); text-decoration: none; border-radius: 999px; }
.sm-scope .sm-logo:focus-visible { outline: 2px solid var(--sm-accent, var(--ds-accent)); outline-offset: 4px; }
.sm-scope .sm-logo-img { display: block; width: 32px; height: 32px; flex: none; border-radius: 9999px; border: 1px solid var(--ds-line); object-fit: cover; }
.sm-scope .sm-logo-text { font-family: var(--font-display, "Bricolage Grotesque", sans-serif); font-size: 1.05rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1; color: var(--ds-fg); text-shadow: var(--ds-logo-text-shadow); }
.sm-scope .sm-toggle { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 0.85rem; min-height: 2.75rem; background-color: var(--ds-glass-control-bg); border: 1px solid var(--ds-line); border-radius: 999px; padding: 0.5rem 1rem; color: var(--ds-fg); font-size: 0.82rem; font-weight: 600; letter-spacing: 0.01em; line-height: 1; cursor: pointer; overflow: visible; pointer-events: auto; -webkit-backdrop-filter: var(--glass-blur-control); backdrop-filter: var(--glass-blur-control); transition: background-color 200ms ease, border-color 200ms ease; }
.sm-scope .sm-toggle:hover { border-color: var(--ds-line-strong); background-color: color-mix(in srgb, var(--ds-fg) 10%, transparent); }
.sm-scope .sm-toggle:focus-visible { outline: 2px solid var(--sm-accent, var(--ds-accent)); outline-offset: 3px; }
.sm-scope .staggered-menu-wrapper[data-open] .sm-toggle { border-color: var(--ds-line-strong); background-color: color-mix(in srgb, var(--ds-fg) 8%, transparent); }
.sm-scope .sm-line:last-of-type { margin-top: 6px; }
.sm-scope .sm-toggle-textWrap { position: relative; margin-right: 0.15em; display: inline-block; height: 1em; overflow: hidden; white-space: nowrap; width: var(--sm-toggle-width, auto); min-width: var(--sm-toggle-width, auto); }
.sm-scope .sm-toggle-measure { position: absolute; top: 0; left: 0; display: flex; flex-direction: column; width: max-content; visibility: hidden; pointer-events: none; white-space: nowrap; }
.sm-scope .sm-toggle-textInner { display: flex; flex-direction: column; line-height: 1; }
.sm-scope .sm-toggle-line { display: block; height: 1em; line-height: 1; }
.sm-scope .sm-icon { position: relative; width: 16px; height: 16px; flex: 0 0 16px; display: inline-flex; align-items: center; justify-content: center; will-change: transform; }
.sm-scope .sm-panel-itemWrap { position: relative; overflow: hidden; border-bottom: 1px solid var(--ds-line); }
.sm-scope .sm-icon-line { position: absolute; left: 50%; top: 50%; width: 100%; height: 2px; background: currentColor; border-radius: 2px; transform: translate(-50%, -50%); will-change: transform; }
.sm-scope .sm-line { display: none !important; }
.sm-scope .sm-scrim { position: absolute; inset: 0; z-index: 4; background: rgb(0 0 0 / 0.42); opacity: 0; pointer-events: none; transition: opacity 220ms ease; }
.sm-scope .staggered-menu-wrapper[data-open] .sm-scrim { opacity: 1; pointer-events: auto; }
.sm-scope .staggered-menu-panel { position: absolute; top: 0; right: 0; width: min(28rem, 100vw); height: 100%; background: var(--ds-glass-menu-bg); border: 1px solid var(--ds-line); display: flex; flex-direction: column; overflow: hidden; z-index: 10; box-shadow: var(--ds-glass-menu-shadow); }
.sm-scope .staggered-menu-panel[aria-hidden='true'] { pointer-events: none; }
.sm-scope [data-position='left'] .staggered-menu-panel { right: auto; left: 0; border-left: 0; border-right: 1px solid var(--ds-line); }
.sm-scope .sm-panel-top { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: calc(0.85rem + env(safe-area-inset-top, 0px)) 1.25rem 0.75rem; }
.sm-scope .sm-panel-brand { display: inline-flex; align-items: center; gap: 0.625rem; min-height: 2.75rem; padding-right: 0.5rem; border-radius: 999px; color: var(--ds-fg); font-family: var(--font-display, "Bricolage Grotesque", sans-serif); font-weight: 700; letter-spacing: -0.02em; text-decoration: none; }
.sm-scope .sm-panel-brand:focus-visible { outline: 2px solid var(--ds-accent); outline-offset: 3px; }
.sm-scope .sm-panel-brand-img { display: block; width: 32px; height: 32px; flex: none; border-radius: 9999px; border: 1px solid var(--ds-line); object-fit: cover; }
.sm-scope .sm-panel-brand-text { font-size: 1.05rem; line-height: 1; }
.sm-scope .sm-panel-close { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 2.75rem; padding: 0 1rem; border: 1px solid var(--ds-line); border-radius: 999px; background: var(--ds-glass-control-bg); color: var(--ds-fg); font-family: inherit; font-size: 0.82rem; font-weight: 600; letter-spacing: 0.01em; line-height: 1; cursor: pointer; transition: background-color 0.2s ease, border-color 0.2s ease; }
.sm-scope .sm-panel-close:hover { border-color: var(--ds-line-strong); background: color-mix(in srgb, var(--ds-fg) 10%, transparent); }
.sm-scope .sm-panel-close:focus-visible { outline: 2px solid var(--ds-accent); outline-offset: 3px; }
.sm-scope .sm-panel-close-icon { flex: none; }
.sm-scope .sm-panel-scroll { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; padding: 0.5rem 1.25rem calc(1.25rem + env(safe-area-inset-bottom, 0px)); }
.sm-scope .sm-prelayers { position: absolute; top: 0; right: 0; bottom: 0; width: min(28rem, 100vw); pointer-events: none; z-index: 5; }
.sm-scope [data-position='left'] .sm-prelayers { right: auto; left: 0; }
.sm-scope .sm-prelayer { position: absolute; top: 0; right: 0; height: 100%; width: 100%; transform: translateX(0); }
.sm-scope .sm-panel-inner { flex: 1; min-height: 100%; display: flex; flex-direction: column; }
.sm-scope .sm-panel-heading { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 0.75rem; }
.sm-scope .sm-panel-eyebrow,
.sm-scope .sm-panel-meta,
.sm-scope .sm-socials-title { margin: 0; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.64rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--ds-fg-subtle); }
.sm-scope .sm-panel-pixels { display: inline-flex; align-items: center; gap: 0.3rem; }
.sm-scope .sm-panel-pixels span { display: block; width: 0.4rem; height: 0.4rem; border-radius: 1px; background: var(--ds-fg-subtle); }
.sm-scope .sm-panel-pixels span:first-child { background: var(--ds-accent); }
.sm-scope .sm-panel-pixels span:nth-child(2) { background: var(--ds-iris); }
.sm-scope .sm-panel-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border-top: 1px solid var(--ds-line); }
.sm-scope .sm-panel-item { position: relative; display: flex; align-items: center; gap: 0.85rem; width: 100%; padding: 1rem 0.15rem; color: var(--ds-fg); font-family: var(--font-display, "Bricolage Grotesque", sans-serif); font-weight: 700; font-size: clamp(1.45rem, 1.1rem + 1.35vw, 2.1rem); cursor: pointer; line-height: 1.08; letter-spacing: -0.025em; text-transform: uppercase; transition: color 0.2s ease; text-decoration: none; }
.sm-scope .sm-panel-index { flex: 0 0 1.75rem; width: 1.75rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.64rem; font-weight: 600; line-height: 1; letter-spacing: 0.06em; color: var(--ds-accent); opacity: var(--sm-num-opacity, 0); }
.sm-scope .sm-panel-list:not([data-numbering]) .sm-panel-index { display: none; }
.sm-scope .sm-panel-itemLabel { display: block; flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; will-change: transform; transform-origin: 50% 100%; }
.sm-scope .sm-panel-itemMarker { flex: 0 0 auto; width: 0.45rem; height: 0.45rem; border-radius: 1px; background: var(--ds-accent); opacity: 0; transform: scale(0.6); transition: opacity 0.2s ease, transform 0.2s ease; }
.sm-scope .sm-panel-item:hover { color: var(--ds-accent); }
.sm-scope .sm-panel-item[aria-current="page"],
.sm-scope .sm-panel-item[aria-current="page"]:hover { color: var(--ds-accent); }
.sm-scope .sm-panel-item[aria-current="page"] .sm-panel-itemMarker { opacity: 1; transform: scale(1); }
.sm-scope .sm-panel-item:focus-visible { outline: 2px solid var(--ds-accent); outline-offset: -2px; border-radius: 4px; }
.sm-scope .sm-panel-footer { margin-top: auto; padding-top: 1.25rem; display: flex; flex-direction: column; gap: 1.25rem; border-top: 1px solid var(--ds-line); }
.sm-scope .sm-socials { display: flex; flex-direction: column; gap: 0.65rem; }
.sm-scope .sm-socials-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: row; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
.sm-scope .sm-socials-item { display: inline-flex; }
.sm-scope .sm-socials-link { display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2.75rem; padding: 0 1rem; border: 1px solid var(--ds-line); border-radius: 999px; background: transparent; color: var(--ds-fg); font-size: 0.82rem; font-weight: 600; line-height: 1; text-decoration: none; transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease; }
.sm-scope .sm-socials-arrow { font-size: 0.78em; color: var(--ds-fg-subtle); transition: color 0.2s ease; }
.sm-scope .sm-socials-link:hover,
.sm-scope .sm-socials-link:focus-visible { color: var(--ds-accent); border-color: color-mix(in srgb, var(--ds-accent) 55%, transparent); background-color: color-mix(in srgb, var(--ds-accent) 6%, transparent); }
.sm-scope .sm-socials-link:hover .sm-socials-arrow,
.sm-scope .sm-socials-link:focus-visible .sm-socials-arrow { color: var(--ds-accent); }
.sm-scope .sm-socials-link:focus-visible { outline: 2px solid var(--ds-accent); outline-offset: 2px; }
.sm-scope .sm-panel-prefs { display: flex; flex-direction: column; gap: 0.75rem; }
.sm-scope .sm-prefs-head { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; min-height: 2.75rem; }
.sm-scope .sm-panel-theme { flex-direction: column; gap: 0.55rem; }
.sm-scope .sm-panel-theme [role='group'] { display: flex; width: 100%; }
.sm-scope .sm-panel-theme [role='group'] button { flex: 1 1 0; padding-inline: 0.5rem; }
@media (min-width: 640px) {
  .sm-scope .sm-panel-top { padding: calc(1rem + env(safe-area-inset-top, 0px)) 2rem 0.75rem; }
  .sm-scope .sm-panel-scroll { padding: 0.5rem 2rem calc(1.5rem + env(safe-area-inset-bottom, 0px)); }
}
@media (max-width: 767px) {
  .sm-scope .staggered-menu-panel { width: 100%; left: 0; right: 0; border-left: 0; border-right: 0; border-top: 0; border-bottom: 0; }
  .sm-scope .sm-prelayers { width: 100%; }
}
      `}</style>
    </div>
  );
};

export default StaggeredMenu;
