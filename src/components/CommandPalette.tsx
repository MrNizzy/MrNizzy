import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRightIcon, CloseIcon, SearchIcon } from './Icons';
import { localized, useI18n } from '../i18n';
import {
  searchIndex,
  type SearchResult,
} from '../search/searchIndex';

const PALETTE_COPY = {
  dialog: localized('Global search', 'Búsqueda global'),
  inputLabel: localized(
    'Search pages, projects and resources',
    'Buscar páginas, proyectos y recursos',
  ),
  placeholder: localized(
    'Search pages, projects and resources…',
    'Buscar páginas, proyectos y recursos…',
  ),
  resultsLabel: localized('Search results', 'Resultados de búsqueda'),
  close: localized('Close search', 'Cerrar búsqueda'),
  external: localized(
    '(opens in a new tab)',
    '(se abre en una pestaña nueva)',
  ),
  noResultsTitle: localized('No results for', 'Sin resultados para'),
  noResultsHint: localized(
    'Try a different word or check the spelling.',
    'Prueba con otra palabra o revisa la ortografía.',
  ),
  resultSingular: localized('result', 'resultado'),
  resultPlural: localized('results', 'resultados'),
  hintNavigate: localized('navigate', 'navegar'),
  hintOpen: localized('open', 'abrir'),
  hintClose: localized('close', 'cerrar'),
};

function optionId(item: SearchResult): string {
  return `command-palette-option-${item.group}-${item.id}`;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const { language, t } = useI18n();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(
    typeof document !== 'undefined' &&
      document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null,
  );

  const groups = useMemo(
    () => searchIndex(query, language),
    [query, language],
  );
  const flatItems = useMemo(
    () => groups.flatMap((group) => group.results),
    [groups],
  );
  const safeActiveIndex =
    flatItems.length === 0
      ? -1
      : Math.min(activeIndex, flatItems.length - 1);
  const activeItem =
    safeActiveIndex >= 0 ? flatItems[safeActiveIndex] : null;

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const previouslyFocused = previousFocusRef.current;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    inputRef.current?.focus({ preventScroll: true });

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [language]);

  useEffect(() => {
    if (!activeItem) return;
    const element = document.getElementById(optionId(activeItem));
    if (element && typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ block: 'nearest' });
    }
  }, [activeItem]);

  const activate = (item: SearchResult) => {
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(item.href);
    }
    onClose();
  };

  const focusableElements = () => {
    const elements: HTMLElement[] = [];
    if (inputRef.current) elements.push(inputRef.current);
    if (closeButtonRef.current) elements.push(closeButtonRef.current);
    return elements;
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        if (flatItems.length > 0) {
          event.preventDefault();
          setActiveIndex((current) => {
            const base = current >= flatItems.length ? 0 : current;
            return (base + 1) % flatItems.length;
          });
        }
        break;
      case 'ArrowUp':
        if (flatItems.length > 0) {
          event.preventDefault();
          setActiveIndex((current) => {
            const base = current >= flatItems.length ? 0 : current;
            return (base - 1 + flatItems.length) % flatItems.length;
          });
        }
        break;
      case 'Home':
        if (flatItems.length > 0) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      case 'End':
        if (flatItems.length > 0) {
          event.preventDefault();
          setActiveIndex(flatItems.length - 1);
        }
        break;
      case 'Enter':
        if (activeItem) {
          event.preventDefault();
          activate(activeItem);
        }
        break;
      case 'Escape':
        event.preventDefault();
        onClose();
        break;
      case 'Tab': {
        event.preventDefault();
        const elements = focusableElements();
        if (elements.length === 0) break;
        const current = elements.indexOf(document.activeElement as HTMLElement);
        const nextIndex = event.shiftKey
          ? current <= 0
            ? elements.length - 1
            : current - 1
          : current >= elements.length - 1
            ? 0
            : current + 1;
        elements[nextIndex]?.focus();
        break;
      }
      default:
        break;
    }
  };

  const trimmedQuery = query.trim();
  const statusText = `${flatItems.length} ${t(
    flatItems.length === 1
      ? PALETTE_COPY.resultSingular
      : PALETTE_COPY.resultPlural,
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-[max(1rem,env(safe-area-inset-top,0px))] sm:items-center sm:p-6"
      data-command-palette="true"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        aria-hidden="true"
        data-command-palette-scrim
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={t(PALETTE_COPY.dialog)}
        className="relative flex max-h-[min(82vh,36rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-surface text-fg shadow-[var(--ds-shadow-float)]"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2 border-b border-line px-3 py-2 sm:px-4">
          <SearchIcon className="ml-1 size-5 shrink-0 text-fg-subtle" />
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            role="combobox"
            aria-expanded={flatItems.length > 0}
            aria-controls="command-palette-results"
            aria-autocomplete="list"
            aria-activedescendant={
              activeItem ? optionId(activeItem) : undefined
            }
            aria-label={t(PALETTE_COPY.inputLabel)}
            placeholder={t(PALETTE_COPY.placeholder)}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-h-11 w-full min-w-0 bg-transparent text-[16px] text-fg placeholder:text-[14px] placeholder:text-fg-subtle focus:outline-none sm:text-sm"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t(PALETTE_COPY.close)}
            className="inline-flex size-11 min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-fg-subtle transition-colors hover:border-line-strong hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div
          id="command-palette-results"
          role="listbox"
          aria-label={t(PALETTE_COPY.resultsLabel)}
          className="min-h-0 flex-1 overflow-y-auto p-2"
        >
          {groups.length > 0 ? (
            groups.map((group) => (
              <div
                key={group.id}
                role="group"
                aria-labelledby={`command-palette-group-${group.id}`}
                className="py-1"
              >
                <h2
                  id={`command-palette-group-${group.id}`}
                  className="px-3 py-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle"
                >
                  {group.label}
                </h2>
                <div className="grid gap-0.5">
                  {group.results.map((item) => {
                    const itemIndex = flatItems.indexOf(item);
                    const selected = itemIndex === safeActiveIndex;

                    return (
                      <div
                        key={`${item.group}-${item.id}`}
                        id={optionId(item)}
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActiveIndex(itemIndex)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => activate(item)}
                        className={[
                          'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 transition-colors',
                          selected
                            ? 'bg-fg/10 text-fg'
                            : 'text-fg-muted hover:bg-fg/5',
                        ].join(' ')}
                      >
                        <span className="grid min-w-0 flex-1 gap-0.5">
                          <span className="truncate text-sm font-semibold text-fg">
                            {item.title}
                          </span>
                          <span className="truncate text-xs text-fg-subtle">
                            {item.subtitle}
                          </span>
                        </span>
                        {item.external ? (
                          <span className="inline-flex shrink-0 items-center text-fg-subtle">
                            <ArrowUpRightIcon className="size-4 shrink-0" />
                            <span className="sr-only">
                              {t(PALETTE_COPY.external)}
                            </span>
                          </span>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="grid gap-1 px-4 py-8 text-center">
              <p className="text-sm font-semibold text-fg">
                {`${t(PALETTE_COPY.noResultsTitle)} “${trimmedQuery}”`}
              </p>
              <p className="text-sm text-fg-muted">
                {t(PALETTE_COPY.noResultsHint)}
              </p>
            </div>
          )}
        </div>

        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {statusText}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-fg-subtle sm:px-5">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border border-line bg-canvas px-1.5 py-0.5 text-[0.6rem] text-fg-muted">
              ↑↓
            </kbd>
            {t(PALETTE_COPY.hintNavigate)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border border-line bg-canvas px-1.5 py-0.5 text-[0.6rem] text-fg-muted">
              Enter
            </kbd>
            {t(PALETTE_COPY.hintOpen)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border border-line bg-canvas px-1.5 py-0.5 text-[0.6rem] text-fg-muted">
              Esc
            </kbd>
            {t(PALETTE_COPY.hintClose)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  return open ? <CommandPaletteDialog onClose={onClose} /> : null;
}

export default CommandPalette;
