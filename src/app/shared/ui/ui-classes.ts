/**
 * Class fragments shared by several primitives.
 *
 * Tailwind finds utilities by scanning source files for complete class names,
 * so every entry here must stay a literal, never an interpolated string.
 */

/** Visible keyboard focus: replaces the native outline with a ring. */
export const FOCUS_RING =
  'outline-hidden focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas';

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

/**
 * Surface shared by text fields and the select trigger. The invalid state
 * follows `aria-invalid="true"`, so forms and hand-written bindings both work.
 */
export const FIELD = [
  'w-full rounded-control border border-line glass-field px-4 py-2.5 text-fg',
  'outline-hidden focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-focus/40',
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger/40',
  'disabled:cursor-not-allowed disabled:opacity-50',
  COLOR_TRANSITION,
].join(' ');
