# 002 — Move overlay entrances onto the strong ease-out token

- **Status**: DONE — implemented in `dbdbbe7`
- **Commit**: 9a96071 (plan stamp)
- **Severity**: MEDIUM
- **Category**: Easing & duration (AUDIT §2)
- **Estimated scope**: 1 file, 4 declarations

## Problem

Every overlay entrance in the app — dialog panel, dialog scrim, mobile menu
backdrop, mobile menu panel — animates with the browser's built-in `ease`
keyword. `ease` is the weakest of the CSS keywords at the start of the motion:
it begins slowly, which delays exactly the moment the user is watching. The
repo already owns a strong ease-out curve, `--ease-standard`, and uses it in
only one place (the card sheen), so the entrances are inconsistent with the
product's own token layer.

Current code:

```scss
/* src/styles.scss:392-405 — current */
  .overlay-fade-in {
    animation: overlayFadeIn 0.25s ease forwards;
  }

  .overlay-fade-out {
    animation: overlayFadeOut 0.25s ease forwards;
  }

  .overlay-panel-in {
    animation: overlayPanelIn 0.25s ease forwards;
  }

  .overlay-panel-out {
    animation: overlayPanelOut 0.25s ease forwards;
  }
```

The curve the repo already defines:

```scss
/* src/styles.scss:48 — current */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
```

## Target

All four keep their 250ms duration and their keyframes; only the timing
function changes, and it comes from the existing token.

```scss
/* target */
  .overlay-fade-in {
    animation: overlayFadeIn 0.25s var(--ease-standard) forwards;
  }

  .overlay-fade-out {
    animation: overlayFadeOut 0.25s var(--ease-standard) forwards;
  }

  .overlay-panel-in {
    animation: overlayPanelIn 0.25s var(--ease-standard) forwards;
  }

  .overlay-panel-out {
    animation: overlayPanelOut 0.25s var(--ease-standard) forwards;
  }
```

Why this curve: `cubic-bezier(0.2, 0, 0, 1)` front-loads the movement (fast out
of the gate, long settle) which is the documented choice for entering and
exiting surfaces. It is not a new value — it is the same curve the sheen uses
at `src/styles.scss:374-375`.

## Repo conventions to follow

- Curves live as tokens in the `@theme` block and are consumed as
  `var(--token)`: `--ease-standard` at `src/styles.scss:48`, consumed at
  `src/styles.scss:373-375` (`transition: transform 700ms var(--ease-standard)`).
  Follow that exemplar; do not inline a `cubic-bezier()` here.
- Overlay timings are pinned by name in consumer code:
  `src/app/components/navbar/navbar.component.ts:26-27` documents
  `CLOSE_ANIMATION_MS = 250` as "keep in sync with the `overlay-*-out` animation
  duration". Do not change the duration, or that constant and its timer break.
- The `@keyframes` themselves (`src/styles.scss:234-272`) already use the right
  physical values (`translateY(12px) scale(0.98)` on entrance, never
  `scale(0)`). Do not touch them.

## Steps

1. **`src/styles.scss`** — in the `@layer components` block, replace the four
   `animation:` declarations shown above so each one reads
   `animation: <name> 0.25s var(--ease-standard) forwards;`. Nothing else in
   those four rules changes.
2. Confirm no other selector in the file uses the bare `ease` keyword for an
   overlay: run a search for `ease forwards` in `src/styles.scss`. The only
   remaining `ease` usages that must stay untouched are none in this file after
   the edit; if you find a fifth overlay class using `ease`, report it instead
   of silently changing it.
3. Do not touch the `@media (prefers-reduced-motion: reduce)` block at
   `src/styles.scss:221-230`. It neutralises these animations for reduced-motion
   users already.

## Boundaries

- Do NOT change keyframe values, durations, delays or the `forwards` fill.
- Do NOT touch `.ui-sheen` (plan `003` owns it) or `src/app/core/directives/scroll-fade-in.directive.ts`
  (its easing is handled separately).
- Do NOT replace the token with a literal `cubic-bezier(0.23, 1, 0.32, 1)` or
  any other curve: the repo's curve is `--ease-standard`, and two competing
  "strong ease-out" values is exactly the token drift the audit flags.
- Do NOT add new tokens or Tailwind utilities.
- If `src/styles.scss` does not match the excerpt (drift since `9a96071`),
  STOP and report.

## Verification

- **Mechanical**:
  - `pnpm exec ng build` → succeeds.
  - In `dist/mrnizzy/browser/styles-*.css`, the four `.overlay-*` rules must
    contain `var(--ease-standard)` and no longer contain `ease forwards`.
  - `pnpm exec ng test --watch=false` → still green (no spec pins these values;
    a failure means something else moved).
- **Feel check**: `pnpm start`, then:
  - Open a dialog from `/resources` (click a resource card) and confirm the
    panel starts moving immediately instead of easing in lazily. Compare at
    DevTools → Animations → playback 10%: the first 25ms must already show
    visible movement.
  - Do the same with the mobile menu (narrow the window, open the burger):
    backdrop and panel should feel like one gesture, not two slow fades.
  - Spam Escape then reopen: no flicker, no half-transparent stuck state.
  - Re-enable `prefers-reduced-motion: reduce` in the Rendering panel: the
    overlays still appear/disappear (instantly), never blank.
- **Done when**: all four overlay animations use `var(--ease-standard)` and the
  dialog/menu entrances visibly commit in the first frames.
