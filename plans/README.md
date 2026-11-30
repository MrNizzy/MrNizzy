# Animation plans

Plans written by the `improve-animations` audit against commit `9a96071`
(recon: Angular 22 + Tailwind 4 + CDK, three.js background only, no motion
library).

They are self-contained: an executor with no context and no taste can apply any
one of them by following its steps literally. Each plan carries the current
code verbatim, the exact target values, the repo conventions to imitate, hard
boundaries and a feel check.

## Plans

| # | Title | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Add press feedback to buttons and toggle chips](001-press-feedback.md) | MEDIUM | DONE |
| 002 | [Move overlay entrances onto the strong ease-out token](002-overlay-entrance-easing.md) | MEDIUM | DONE |
| 003 | [Gate the card sheen to real pointer hover](003-sheen-hover-gating.md) | MEDIUM | DONE |
| 004 | [Animate the dialog out instead of snapping it away](004-dialog-exit-animation.md) | MEDIUM | PARKED |

Plans 001-003 live on branch `chore/animation-polish` (commits `2e1d7c3`,
`803ca69`, `dbdbbe7`, plus `e3c3a1f` for the two spec guards). Plan 004 was
implemented and then parked on `plan/animation-batch-b` (`79a1f5a`) — see
"Why this was parked" in the plan for the evidence.

## Recommended execution order

1. **001** — independent, highest interaction frequency (every button press).
2. **003** — independent, user-visible accessibility fix on touch.
3. **002** — independent, four declarations, improves every overlay.
4. **004** — depends on **002**: it reuses `overlay-panel-out` /
   `overlay-fade-out`, so land the curve change first and the exit animation
   inherits it.

Plans 001 and 003 both touch the "interactive surface" layer but in different
files (`ui-classes.ts` / directives vs. `styles.scss`), so they can run in
parallel.

## Dependencies

- `004 → 002` (shared overlay classes; no merge conflict, only ordering for a
  single feel check).
- No other plan reads or writes the same lines.

## Deliberately not planned

Findings left out of this batch (from the audit), each worth its own plan when
wanted:

- **Scroll-reveal rework** (`src/app/core/directives/scroll-fade-in.directive.ts:32-36`):
  weak `ease`, 600ms, and the `transition` stays attached to the element after
  it completes.
- **Mobile menu reopen restarts the keyframe** (`navbar.component.ts:85-103`):
  keyframes are not retargetable; a reversible overlay should use transitions.
- **Duration-token consolidation** (`styles.scss:149-150` are dead; five
  hand-typed durations in use).
- **Reduced-motion blanket rule** (`styles.scss:221-230`) neutralises every
  transition, redundant with the `motion-safe:` variants already in use.
- **Missed opportunities**: the select panel appears with no motion and no
  transform origin; theme switch and route changes teleport.
