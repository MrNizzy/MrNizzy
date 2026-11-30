# 004 — Animate the dialog out instead of snapping it away

- **Status**: PARKED — implemented on `plan/animation-batch-b` as `79a1f5a`, not merged. See "Why this was parked" at the end.
- **Commit**: 9a96071 (plan stamp)
- **Severity**: MEDIUM
- **Category**: Interruptibility & timing (AUDIT §4)
- **Estimated scope**: 1 source file, 1 spec file, ~40 lines

## Problem

The dialog entrance is animated (250ms, `translateY(12px) scale(0.98)` → rest,
applied by the `overlay-panel-in` class on the dialog host at
`src/app/shared/ui/dialog/dialog.component.ts:42-48`), but the exit is not. The
CDK disposes the overlay synchronously, so the panel and the dimmed backdrop
vanish in one frame. The entrance teaches the user that this surface has
physical behaviour; the close contradicts it, and the contradiction is sharpest
exactly when the user is watching for confirmation (clicking "Confirm").

Current code:

```ts
// src/app/shared/ui/dialog/dialog.service.ts:69-93 — current
  open<R = unknown, D = unknown, C = unknown>(
    component: ComponentType<C>,
    config: UiDialogConfig<D> = {}
  ): DialogRef<R, C> {
    const context: UiDialogContext = {
      titleId: `app-ui-dialog-title-${nextTitleId++}`,
      // Like restoreFocus, this assumes the opener is the focused element.
      theme: themeScopeOf(this.document.activeElement),
    };

    return this.dialog.open<R, D, C>(component, {
      hasBackdrop: true,
      autoFocus: 'first-tabbable',
      restoreFocus: true,
      closeOnNavigation: true,
      ariaModal: true,
      width: DEFAULT_WIDTH,
      maxHeight: DEFAULT_MAX_HEIGHT,
      ...config,
      backdropClass: [...BACKDROP_CLASSES, ...toArray(config.backdropClass)],
      panelClass: [...PANEL_CLASSES, ...toArray(config.panelClass)],
      ariaLabelledBy: context.titleId,
      providers: [{ provide: UI_DIALOG_CONTEXT, useValue: context }],
    });
  }
```

Facts about the installed CDK (`@angular/cdk` 22.3.0) that constrain the fix —
verify them yourself before editing, they are the reason for the approach:

- `DialogRef.close()` calls `overlayRef.dispose()` synchronously; there is **no**
  container exit hook (unlike Angular Material's `_startExitAnimation`).
- `DialogRef.close()` calls `_canClose(result)` first, which returns
  `!config.closePredicate || config.closePredicate(result, config, componentInstance)`.
  **Every** close path (programmatic, Escape via `close()`, backdrop click,
  navigation) funnels through it.
- `DialogRef.overlayRef` is public, and `OverlayRef.overlayElement` (the pane
  that carries `app-ui-dialog-panel`) and `OverlayRef.backdropElement` are
  public getters.
- `dialog.service.spec.ts:53` asserts that `disableClose` stays falsy, so
  `disableClose: true` is **not** an acceptable implementation: it would
  silently drop Escape and backdrop dismissal unless we reimplemented their
  modifier-key and `_recaptureFocus` semantics.

Therefore: intercept with `closePredicate`, play the existing exit classes, then
call `close()` again once the animation has run.

## Target

```ts
// src/app/shared/ui/dialog/dialog.service.ts — target
/** Keep in sync with `.overlay-panel-out` / `.overlay-fade-out` in styles.scss. */
const EXIT_ANIMATION_MS = 250;

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

// … inside the class, replacing `open`:

  open<R = unknown, D = unknown, C = unknown>(
    component: ComponentType<C>,
    config: UiDialogConfig<D> = {}
  ): DialogRef<R, C> {
    const context: UiDialogContext = {
      titleId: `app-ui-dialog-title-${nextTitleId++}`,
      // Like restoreFocus, this assumes the opener is the focused element.
      theme: themeScopeOf(this.document.activeElement),
    };

    let ref: DialogRef<R, C> | undefined;
    let exitStarted = false;
    let allowClose = false;

    /**
     * Runs on every close path before the CDK disposes the overlay: plays the
     * exit animation, then lets the deferred `close()` through. Returning
     * `false` cancels the current close without emitting `closed`.
     */
    const closeAfterExit = <Result, Component, Cfg extends DialogConfig>(
      result: Result | undefined
    ): boolean => {
      // Our own deferred close (or a repeated call after it): let it dispose.
      if (allowClose) return true;
      // Already animating out: drop extra attempts (double click, Escape).
      if (exitStarted) return false;
      exitStarted = true;

      const view = this.document.defaultView;
      if (!view || view.matchMedia?.(REDUCED_MOTION_QUERY).matches) {
        // No animation: let the CDK close synchronously.
        return true;
      }

      ref?.overlayRef.overlayElement.classList.add('overlay-panel-out');
      ref?.overlayRef.backdropElement?.classList.add('overlay-fade-out');

      view.setTimeout(() => {
        allowClose = true;
        ref?.close(result as R | undefined);
      }, EXIT_ANIMATION_MS);

      return false;
    };

    ref = this.dialog.open<R, D, C>(component, {
      hasBackdrop: true,
      autoFocus: 'first-tabbable',
      restoreFocus: true,
      closeOnNavigation: true,
      ariaModal: true,
      width: DEFAULT_WIDTH,
      maxHeight: DEFAULT_MAX_HEIGHT,
      ...config,
      backdropClass: [...BACKDROP_CLASSES, ...toArray(config.backdropClass)],
      panelClass: [...PANEL_CLASSES, ...toArray(config.panelClass)],
      ariaLabelledBy: context.titleId,
      providers: [{ provide: UI_DIALOG_CONTEXT, useValue: context }],
      // After `...config` so a caller cannot drop the exit animation.
      closePredicate: closeAfterExit,
    });

    return ref;
  }
```

`overlay-panel-out` and `overlay-fade-out` already exist as global component
classes in `src/styles.scss:392-405`; they animate the same values the
entrance uses (`translateY(12px) scale(0.98)`, opacity → 0) with `forwards`,
so no new CSS is needed. They are applied to the CDK pane/backdrop elements,
which live outside the component tree, so global classes reach them.

## Repo conventions to follow

- The service is the single owner of dialog policy (accessibility wiring,
  defaults, classes) — see its class doc at
  `src/app/shared/ui/dialog/dialog.service.ts:51-58`. Keep the new logic here;
  do not push it into `app-ui-dialog` or into consumers.
- Duration constants that must mirror CSS are documented inline:
  `src/app/components/navbar/navbar.component.ts:26-27`
  (`/** Keep in sync with the `overlay-*-out` animation duration in styles.scss. */`).
  Copy that convention for `EXIT_ANIMATION_MS`.
- Tests use the real CDK with `TestBed.inject(Dialog)` and `TestBed.tick()`:
  see `src/app/shared/ui/dialog/dialog.service.spec.ts:17-43,108-123`. Follow
  that style; do not introduce a fake `Dialog`.
- Callers override config through `...config`; anything the service must own
  goes after it (existing pattern: `ariaLabelledBy`, `providers`).

## Steps

1. **`src/app/shared/ui/dialog/dialog.service.ts`** — add the two module-level
   constants (`EXIT_ANIMATION_MS`, `REDUCED_MOTION_QUERY`) directly under
   `const DEFAULT_MAX_HEIGHT = 'calc(100dvh - 2rem)';` (line 44). `DialogConfig`
   is already imported at line 1; no new import is needed.
2. Replace `open()` (lines 69-93) with the target implementation above.
3. **`src/app/shared/ui/dialog/dialog.service.spec.ts`** — add two tests after
   the existing `resolves closed with the result` case:
   - "keeps the panel mounted while it animates out":
     ```ts
     it('keeps the panel mounted while it animates out', async () => {
       const ref = service.open(DataDialogComponent, { data: { name: 'Ada' } });
       TestBed.tick();
       let closed = false;
       ref.closed.subscribe(() => (closed = true));

       ref.close('done');

       expect(pane().classList).toContain('overlay-panel-out');
       expect(closed).toBe(false);
       expect(TestBed.inject(Dialog).openDialogs).toContain(ref);

       await new Promise((resolve) => setTimeout(resolve, 300));
       expect(closed).toBe(true);
       expect(TestBed.inject(Dialog).openDialogs).not.toContain(ref);
     });
     ```
   - "closes immediately for reduced motion": stub `matchMedia` for the dialog's
     document before opening, mirroring the pattern already used in
     `src/app/components/animated-background/animated-background.spec.ts:206`
     (`vi.spyOn(window, 'matchMedia')` returning `matches: true` only for the
     reduced-motion query), then assert `ref.close('done')` disposes
     synchronously: `expect(TestBed.inject(Dialog).openDialogs).not.toContain(ref)`
     right after the call. Restore the spy in a `finally`/`afterEach`.
4. Do not change the existing test at line 53 that asserts `disableClose` is
   falsy — it is the guard against the wrong implementation.

## Boundaries

- Do NOT set `disableClose: true`, do NOT subscribe to `keydownEvents` or
  `backdropClick`, and do NOT reimplement Escape or backdrop dismissal: the CDK
  keeps owning those semantics.
- Do NOT add new CSS, keyframes or classes; reuse `overlay-panel-out` and
  `overlay-fade-out`.
- Do NOT move the exit into `dialog.component.ts` or into consumers
  (`resource-dialog.component.ts`, `ui-kit-demo-dialog.component.ts`): they
  must keep calling `dialogRef.close()` / the close button unchanged.
- Do NOT change `DIALOG` scroll strategy, focus restoration or `aria` wiring.
- Do NOT store timers in a shared array or cancel them on service destroy: the
  service is `providedIn: 'root'`, and a dialog outliving a teardown is not a
  scenario in this app.
- If `dialog.service.ts` does not match the excerpt (drift since `9a96071`),
  STOP and report.

## Verification

- **Mechanical**:
  - `pnpm exec ng lint` → no errors.
  - `pnpm exec ng build` → succeeds.
  - `pnpm exec ng test --watch=false` → dialog specs green, including the two
    new cases.
- **Feel check**: `pnpm start`, open the UI kit dialog (`/ui-kit`) and:
  - Click "Confirm": the panel scales down and fades for ~250ms **and** the
    scrim fades with it, instead of both disappearing in one frame.
  - Press Escape mid-animation: the dialog does not reappear or double-animate.
  - Click the backdrop, then immediately click the trigger again: the new
    dialog opens normally (no stuck `overlay-panel-out` on the fresh pane).
  - Tab to the close button, press Enter: focus returns to the opener only
    after the panel is gone (not while it is still visible).
  - In DevTools → Animations at 10% playback, the exit must end at
    `opacity: 0` and hold there until removal; a flash of full opacity means
    the `forwards` fill was lost.
  - Rendering panel → `prefers-reduced-motion: reduce`: the dialog closes
    instantly, with no 250ms dead time before `closed` fires.
- **Done when**: every dismissal route (button, Escape, backdrop, navigation,
  programmatic `close()`) plays the same ~250ms exit, `closed` emits after it,
  and reduced-motion users get the immediate close.

## Why this was parked

The plan was implemented exactly as written (`79a1f5a` on
`plan/animation-batch-b`) and the central behaviour works: the pane and
backdrop stay mounted for the exit, both new specs pass, lint and build are
green. Verification then exposed costs the plan did not anticipate:

1. **12 existing assertions in 4 spec files encode the synchronous close** and
   fail: `dialog.component.spec.ts` (8), `resources.component.spec.ts` (1),
   `ui-kit.component.spec.ts` (1), `select.component.spec.ts` (1),
   `resource-dialog.component.spec.ts` (1). All of them assert the post-close
   state right after `settle()`; each needs to await the 250ms exit.
2. **`Dialog.closeAll()` now defers disposal per dialog.** The resource-dialog
   date test opens a second dialog immediately after `closeAll()` and reads a
   stale `time` element from the first, still-animating one.
3. **Escape loses its focus origin.** The CDK calls
   `close(undefined, { focusOrigin: 'keyboard' })`; the predicate cancels that
   call, and the deferred `ref.close(result)` carries no options, so
   `_closeInteractionType` becomes `'program'` and focus is restored without
   `focus-visible` styling. A keyboard user pressing Escape gets an opener
   without a visible focus ring.
4. **`closed` emits 250ms late for every close**, so every consumer awaiting a
   dialog result pays the animation duration.

Points 3 and 4 are recoverable (record the origin from `keydownEvents` /
`backdropClick` and pass it to the deferred close; update the 12 assertions),
but the trade is a global change to close semantics in exchange for a cosmetic
250ms fade. AUDIT §4 asks for the *system's response* to snap and does not list
a missing exit animation as a defect, so the change was not merged. Reinstating
it is a product decision, not a bug fix.

