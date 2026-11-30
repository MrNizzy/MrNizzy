# 003 — Gate the card sheen to real pointer hover and slow it down less

- **Status**: DONE — implemented in `803ca69` (step 3 skipped, as allowed)
- **Commit**: 9a96071 (plan stamp)
- **Severity**: MEDIUM
- **Category**: Accessibility (AUDIT §6) + Purpose & frequency (AUDIT §1)
- **Estimated scope**: 1 source file, 1 spec file

## Problem

`.ui-sheen` is the only hand-written hover animation in the codebase, and it is
the only one that is not gated to devices that actually hover. Tailwind 4
wraps every `hover:` and `group-hover:` utility it emits in
`@media (hover: hover)` — verified in the built CSS — but this block is plain
SCSS, so on a phone (or a touch laptop) every tap on an interactive card fires
`:hover` and plays the full light sweep while the browser navigates.

It also runs for 700ms, which is long for a hover affordance: the user has
usually clicked or moved on before the band finishes crossing the card.

Current code:

```scss
/* src/styles.scss:351-390 — current */
  .ui-sheen {
    position: relative;
    overflow: hidden;
    isolation: isolate;

    &::after {
      content: "";
      position: absolute;
      z-index: -1;
      top: -50%;
      bottom: -50%;
      left: -50%;
      width: 50%;
      pointer-events: none;
      background: linear-gradient(
        to right,
        transparent,
        var(--ds-sheen),
        transparent
      );
      opacity: 0;
      transform: translateX(-120%) skewX(-12deg);
      transition:
        transform 700ms var(--ease-standard),
        opacity 700ms var(--ease-standard);
    }

    &:hover::after,
    &:focus-visible::after,
    &:has(:focus-visible)::after {
      opacity: 1;
      transform: translateX(320%) skewX(-12deg);
    }

    @media (prefers-reduced-motion: reduce) {
      &::after {
        display: none;
      }
    }
  }
```

## Target

Three changes, all inside `.ui-sheen`: the pointer path moves behind
`(hover: hover) and (pointer: fine)`, the keyboard path stays global, and the
duration drops from 700ms to 450ms. Geometry, colours and `z-index` are
untouched.

```scss
/* target */
  .ui-sheen {
    position: relative;
    overflow: hidden;
    isolation: isolate;

    &::after {
      content: "";
      position: absolute;
      z-index: -1;
      top: -50%;
      bottom: -50%;
      left: -50%;
      width: 50%;
      pointer-events: none;
      background: linear-gradient(
        to right,
        transparent,
        var(--ds-sheen),
        transparent
      );
      opacity: 0;
      transform: translateX(-120%) skewX(-12deg);
      transition:
        transform 450ms var(--ease-standard),
        opacity 450ms var(--ease-standard);
    }

    /*
     * Pointer path: only devices that can really hover. Touch browsers fire
     * :hover on tap, which would flash the band while the link navigates.
     */
    @media (hover: hover) and (pointer: fine) {
      &:hover::after {
        opacity: 1;
        transform: translateX(320%) skewX(-12deg);
      }
    }

    /* Keyboard path: focus exists regardless of the pointing device. */
    &:focus-visible::after,
    &:has(:focus-visible)::after {
      opacity: 1;
      transform: translateX(320%) skewX(-12deg);
    }

    @media (prefers-reduced-motion: reduce) {
      &::after {
        display: none;
      }
    }
  }
```

450ms is the deliberate middle: long enough that the band reads as a sweep
rather than a jump, short enough that the feedback finishes during a normal
click. This is a decorative affordance, not press feedback, so it does not use
the 100–160ms press budget.

## Repo conventions to follow

- Hand-written component styles live in the `@layer components` block of
  `src/styles.scss`; the comment block above `.ui-sheen` documents *why* the
  pseudo-element is structured this way (extend it, do not delete it).
- The reduced-motion opt-out already exists and stays exactly as is:
  `@media (prefers-reduced-motion: reduce) { &::after { display: none } }`.
- For the media query, follow the canonical form used by the audit:
  `@media (hover: hover) and (pointer: fine)`.
- The transition curve is the repo token `var(--ease-standard)`; keep it.
- The spec reads the computed pseudo-element style:
  `src/app/shared/ui/card/card.directive.spec.ts:168-182` (it asserts
  `transitionDuration` and geometry). Follow that style for the new assertion.

## Steps

1. **`src/styles.scss`** — replace the `.ui-sheen` block (lines 351-390) with
   the target block above. Keep the existing explanatory comment above
   `.ui-sheen` (the one starting "Hover sheen: a diagonal band…") and add the
   three-line comment inside it about the pointer query.
2. **`src/app/shared/ui/card/card.directive.spec.ts`** — line 179 currently
   reads:
   ```ts
   expect(band.transitionDuration).toBe('0.7s, 0.7s');
   ```
   Change it to:
   ```ts
   expect(band.transitionDuration).toBe('0.45s, 0.45s');
   ```
3. **`src/app/shared/ui/card/card.directive.spec.ts`** — add one test right
   after the geometry test (inside the same `describe` for the interactive
   card) that documents the touch behaviour. Browser mode cannot emulate
   `(hover: none)` reliably, so assert the structure instead: the pointer rule
   must sit inside the hover media query, which the static analysis of computed
   styles cannot see. Skip this step if it cannot be expressed without a flaky
   media-query mock, and note it in the plan status; the mechanical check below
   covers it.

## Boundaries

- Do NOT change the gradient, the `-120%`/`320%` offsets, the `skewX(-12deg)`,
  `width: 50%`, `z-index: -1` or `isolation: isolate` — the sheen's geometry is
  already correct and the `isolation` value is load-bearing (it keeps the band
  under the content but over the card background).
- Do NOT animate `filter` or `background-position`; `transform` + `opacity`
  stay the only animated properties.
- Do NOT remove the keyboard-focus path.
- Do NOT touch `card.directive.ts` classes or any other component.
- Do NOT change the `prefers-reduced-motion` opt-out.
- If the `.ui-sheen` block does not match the excerpt (drift since `9a96071`),
  STOP and report.

## Verification

- **Mechanical**:
  - `pnpm exec ng build` → succeeds.
  - In `dist/mrnizzy/browser/styles-*.css`, the `.ui-sheen:hover:after` rule
    must appear **inside** `@media (hover:hover) and (pointer:fine)`, and
    `.ui-sheen:focus-visible:after` must appear outside it. Grep both.
  - `pnpm exec ng test --watch=false` → `card.directive` specs green with the
    `0.45s, 0.45s` assertion.
- **Feel check**: `pnpm start`, then:
  - Hover a project card's text area (not the image): the band sweeps across in
    under half a second and is done before you can click twice.
  - Tab through the `/projects` cards: focus still plays the sweep.
  - In DevTools → Device toolbar, switch to a touch device (or set
    `Emulate CSS media feature hover: none`), tap a card: **no sweep** before
    navigation.
  - Rendering panel → `prefers-reduced-motion: reduce`: no band at all, on
    hover or focus.
  - Animations panel at 10% playback: the band enters and exits smoothly, with
    no jump at the start (a jump means the old 700ms was masking a layout
    change).
- **Done when**: the hover sweep is absent on touch-emulated devices, present on
  pointer devices and keyboard focus, and completes in 450ms.
