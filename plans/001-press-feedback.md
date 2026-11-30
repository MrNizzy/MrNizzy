# 001 — Add press feedback to buttons and toggle chips

- **Status**: DONE — implemented in `2e1d7c3` (+ `e3c3a1f` for the two legacy-decoration guards it tripped)
- **Commit**: 9a96071 (plan stamp)
- **Severity**: MEDIUM
- **Category**: Physicality & origin (AUDIT §3) + Easing (AUDIT §2)
- **Estimated scope**: 4 source files, 3 spec files, ~30 lines

## Problem

Nothing in the app reacts to being pressed. A grep for `active:` across `src/`
returns zero matches, so every button, chip and nav control is visually inert
while the pointer is down. The most repeated gesture in the product — clicking
a control — gets no response until the click completes (navigation, dialog,
filter), which makes the UI feel like it is not listening.

Current code:

```ts
// src/app/shared/ui/ui-classes.ts:12-13 — current
/** Colour transitions, disabled automatically for reduced-motion users. */
export const COLOR_TRANSITION = 'motion-safe:transition-colors duration-150';
```

```ts
// src/app/shared/ui/button/button.directive.ts:8 — current
const BASE = `inline-flex items-center justify-center gap-2 rounded-control font-semibold select-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING} ${COLOR_TRANSITION}`;
```

```ts
// src/app/shared/ui/chip/chip.directive.ts:17 and :21 — current
const INTERACTIVE = `cursor-pointer text-fg-muted hover:border-line-strong hover:text-fg hover:bg-fg/5 ${FOCUS_RING} ${COLOR_TRANSITION}`;
const SELECTED_INTERACTIVE = `cursor-pointer hover:bg-accent-fill-hover ${FOCUS_RING} ${COLOR_TRANSITION}`;
```

```ts
// src/app/components/navbar/navbar.component.ts:31 — current
const ICON_BUTTON = `inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-control text-fg-muted hover:bg-fg/5 hover:text-fg ${FOCUS_RING} ${COLOR_TRANSITION}`;
```

## Target

Press feedback is `scale(0.97)` held for 150ms on a strong ease-out curve, and
it is dropped entirely for users who ask for reduced motion.

```ts
// src/app/shared/ui/ui-classes.ts — target
/**
 * Interaction transitions: colour changes and press feedback, disabled for
 * users who ask for reduced motion.
 *
 * The property list is explicit on purpose:
 * - `transition-colors` and `transition-transform` cannot be combined: both set
 *   `transition-property` and the later utility wins.
 * - `transition-all` would animate layout properties off the compositor.
 * - Tailwind 4 renders `scale-*` as the standalone `scale` property (not as
 *   `transform`), so `scale` must be in the list.
 */
export const COLOR_TRANSITION =
  'motion-safe:transition-[color,background-color,border-color,transform,translate,scale,rotate] ease-standard duration-150';

/** The surface gives slightly under the pointer. Pair with COLOR_TRANSITION. */
export const PRESS_FEEDBACK = 'motion-safe:active:scale-[0.97]';
```

`ease-standard` is the existing Tailwind utility generated from
`--ease-standard: cubic-bezier(0.2, 0, 0, 1)` in `src/styles.scss:48`. Do not
add a new curve.

Result in the browser: `transform`-class feedback at 96.9% → no layout shift,
no motion for reduced-motion users, colour transitions unchanged.

## Repo conventions to follow

- Class fragments live in `src/app/shared/ui/ui-classes.ts` as literal strings,
  never interpolated, because Tailwind scans source text (see the file header).
  Long fragments are built with `.join(' ')`, as `FIELD` does at
  `src/app/shared/ui/ui-classes.ts:19-25`.
- Motion is gated with Tailwind's `motion-safe:` variant everywhere else in the
  codebase — exemplar: `src/app/shared/ui/card/card.directive.ts:26`
  (`motion-safe:transition-colors`) and
  `src/app/components/project-showcase/project-showcase.component.html:71`
  (`motion-safe:transition-transform motion-safe:duration-500`).
- Timing tokens exist but are not consumed yet (`--ds-duration-fast: 150ms` at
  `src/styles.scss:149`). This plan keeps `duration-150`, which equals that
  token's value; do not introduce a second duration scale.

## Steps

1. **`src/app/shared/ui/ui-classes.ts`** — replace the `COLOR_TRANSITION`
   export with the target version above and add `PRESS_FEEDBACK` right below
   it. Keep the existing `FOCUS_RING` export untouched.

2. **`src/app/shared/ui/button/button.directive.ts`** — import
   `PRESS_FEEDBACK` alongside `COLOR_TRANSITION` (line 2) and append it to
   `BASE` (line 8):

   ```ts
   import { COLOR_TRANSITION, FOCUS_RING, PRESS_FEEDBACK } from '../ui-classes';

   const BASE = `inline-flex items-center justify-center gap-2 rounded-control font-semibold select-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING} ${COLOR_TRANSITION} ${PRESS_FEEDBACK}`;
   ```

   Do not add a pressed state to disabled buttons: Tailwind's `active:` still
   applies on a disabled `<button>` in some browsers. Accept it, or verify in
   step 6 that a disabled button does not shrink; if it does, use
   `motion-safe:enabled:active:scale-[0.97]` instead of
   `motion-safe:active:scale-[0.97]` in `PRESS_FEEDBACK` only.

3. **`src/app/shared/ui/chip/chip.directive.ts`** — import `PRESS_FEEDBACK`
   (line 10) and append it to `INTERACTIVE` (line 17) and
   `SELECTED_INTERACTIVE` (line 21). Static chips (`STATIC`, line 15) must not
   get it: they are labels, not controls.

4. **`src/app/components/navbar/navbar.component.ts`** — import `PRESS_FEEDBACK`
   (line 19) and append it to `ICON_BUTTON` (line 31). This single change covers
   the theme toggle, the mobile burger and the menu close button, which all use
   `iconButtonClasses`. Leave `DESKTOP_LINK`, `MOBILE_LINK` and `BRAND` alone:
   text links do not need press feedback.

5. **Specs** — update the two assertions that pin the old fragment:
   - `src/app/shared/ui/button/button.directive.spec.ts:145-147`: rename the test
     to `it('gives press feedback only for users who accept motion')` and assert
     `classList` contains `motion-safe:active:scale-[0.97]` and `ease-standard`
     (instead of `motion-safe:transition-colors`).
   - `src/app/shared/ui/card/card.directive.spec.ts:132` asserts
     `motion-safe:transition-colors` on the card directive. That class is a
     literal in `card.directive.ts:26`, not this constant, so it keeps passing —
     do not change it.
   - Add to `src/app/shared/ui/chip/chip.directive.spec.ts` (create the case in
     the existing `describe` for interactive chips) one assertion that a toggle
     chip's `classList` contains `motion-safe:active:scale-[0.97]`, and one that
     a static chip's does not.

## Boundaries

- Do NOT touch `src/app/shared/ui/card/card.directive.ts`, `link.directive.ts`,
  `input.directive.ts` or `select.component.ts` — the shared constant already
  reaches them where it should.
- Do NOT touch the three templates that hardcode
  `motion-safe:transition-colors` (`resources.component.html:64`,
  `contact.component.html:103`, `about.component.html:112`): they are colour
  only, with no pressable surface.
- Do NOT change `duration-150` to another duration, do not add new CSS
  variables, do not add dependencies.
- Do NOT use `transition-all` or `active:scale-95`: the first animates layout
  properties, the second is stronger than the 0.95–0.98 band the audit allows.
- If a file does not match the excerpts above (drift since commit `9a96071`),
  STOP and report instead of improvising.

## Verification

- **Mechanical**:
  - `pnpm exec ng lint` → no errors.
  - `pnpm exec ng build` → succeeds.
  - `pnpm exec ng test --watch=false` → all specs pass.
  - `pnpm exec ng build` then search the built CSS for `scale-\[0\.97\]` and
    `ease-standard`; both classes must exist in `dist/mrnizzy/browser/styles-*.css`.
- **Feel check**: `pnpm start` and:
  - Press and hold the hero's "View projects" button with the mouse: the
    surface shrinks slightly and springs back on release, without the text
    reflowing.
  - Do the same on a filter chip in `/projects`: the chip responds, the static
    tag chips next to it do not.
  - Release without completing the click (drag off the button): it returns to
    full size — the feedback is not sticky.
  - In DevTools → Rendering → `prefers-reduced-motion: reduce`: pressing a
    button changes nothing visually. Nothing should still be scaling.
  - In DevTools → Animations panel, set playback to 10% and confirm the shrink
    starts immediately (no delay) and is symmetric in and out.
- **Done when**: every button, toggle chip and navbar icon button gives a
  visible, subtler-than-5% press response on mouse down, and no press response
  exists under reduced motion.
