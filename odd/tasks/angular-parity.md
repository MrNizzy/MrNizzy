# Angular parity for the React portfolio

Bring CI/lint/tests, light theme with a System/Light/Dark selector, and low-performance mode from the Angular version; discard the resources dialog.

## Specs

### S1 — CI, lint and tests
User scope (approved): "**CI, lint y tests** — la versión Angular tenía suite de pruebas y el workflow `.github/workflows/ci.yml` corre `ng lint`, `ng build` y `ng test`. En la rama React no hay test runner ni lint y ese workflow todavía apunta a Angular: **si hacés push/PR ahora, CI falla**. Es lo primero que conviene resolver antes de publicar."

### S2 — Light theme and selector
User scope (approved): "**Tema claro y selector Sistema/Claro/Oscuro** — Angular tenía `ThemeService` + script pre-paint para evitar flash + preferencia persistida en `localStorage` (`theme`). La versión React es dark-only por concepto; si quieres paridad, hay que definir tokens claros y adaptar los componentes glass/Dither."

Acceptance details: light/dark tokens in `src/styles.css` via `data-theme`; pre-paint script in `index.html`; `ThemeProvider` persistence under `theme`; three-state selector (`System/Light/Dark` — `Sistema/Claro/Oscuro`); all current React components, glass surfaces, Dither and FluidGlass adapt to both themes; default system preference.

### S3 — Low-performance mode
User scope (approved): "**Modo de bajo rendimiento** — Angular detectaba `save-data`, poca memoria/cores, WebGL por software y frames lentos (`data-perf="low"`) para simplificar vidrio/animaciones. React solo contempla `prefers-reduced-motion`, pausa por `visibilitychange`, límite de DPR y fallback WebGL2."

Acceptance details: pure detection thresholds (`saveData`, `deviceMemory <= 4`, `hardwareConcurrency <= 2`, software/no hardware WebGL2, slow frames > 40 ms); sessionStorage `perf-tier`; `data-perf="low"` on `<html>` before first render; glass becomes near-opaque with no backdrop blur and Dither is not mounted in low mode; reduced transparency shares the solid glass variables.

### S4 — Resources dialog is out of scope
User scope (approved): "el del dialogo descartemoslo"

## Tasks

- T1 — S1 — CI, lint, Vitest test suite and workflow — parent — commit: 351e0a7
- T2 — S2 — Light theme tokens, pre-paint script, ThemeProvider and System/Light/Dark selector — worker/parent — commit: 1323cc5
- T3 — S3 — Low-performance detection, `data-perf="low"` styling and background adaptation — worker/parent — commit: 1323cc5

## Log

- L1 (user): "Hagamos los 3 primeros, el del dialogo descartemoslo"
- L2 (prior user): "¿Falta algo para traer de la otra versión?"
- L3 (decision): The three approved items are the proposed CI/lint/tests, light theme + System/Light/Dark selector, and low-performance mode. The resources detail dialog is explicitly discarded.
- L4 (scope detail): T2 default preference is system and the selector has three explicit states; T3 low mode skips Dither and turns glass solid. Worker implemented T2/T3 integration; parent added 15 theme/performance tests and verified light/dark/low-perf screenshots.
- L5 (commit note): T2 and T3 share src/styles.css, index.html and main providers, so they ship together in commit 1323cc5.
- L6 (verify): Independent verification found low-mode gaps: ProfileCard kept its 20px blur, exact 40 ms frames were flagged due to float rounding, and FluidGlass still mounted on /404 in low mode. Fixed with a solid/no-blur ProfileCard rule, threshold tolerance and a NotFoundPage perf guard, plus regression tests (25 total).
- L7 (user feedback): Low-performance mode activated without user opt-in. It now ignores stale `perf-tier` values via `perf-tier-v2`, only flags memory ≤2 GB or a single core, uses a normal WebGL2 probe (no `failIfMajorPerformanceCaveat`) and waits 2 s before sampling slow frames; 27 tests pass.
- L8 (user feedback): Desktop open menu looked broken (header strip separated from a translucent panel). The panel is now opaque solid surface without backdrop blur, the open header clears immediately, and the side panel applies from 768px (mobile ≤767px stays full-screen). Verified at 1280/960/768/390 in Spanish light theme.
- L9 (user feedback): Mobile menu redesigned as a purposeful full-screen navigation sheet instead of desktop panel scaling down. Added a Navegación eyebrow with pixel cluster, hairline index rows (number, label, active square), safe-area padding and 100dvh height; socials moved to compact 44px pills and Tema became a full-width segmented control in a bottom utility footer. Desktop side sheet uses min(28rem, 100vw) from 768px; theme/language pills use inset ring so buttons hit 44px. Verified at 360/390/590/768/1280 in Spanish light/dark.
- L10 (user feedback): Theme switch with menu open left panel transparent because the page header controls were overlaid and theme-dependent GSAP context re-initialized. Replaced overlay approach with a self-contained navigation dialog: page header hides and becomes inert while open; dialog owns its top bar (brand + Cerrar), scrollable body, and Preferencias section (LanguageToggle + full-width ThemeSelector); desktop gets a dimming scrim and side sheet. GSAP setup no longer depends on theme color; focus moves to Cerrar on open, traps Tab, returns to the menu trigger on close, and Escape/scrim click close. Verified open + live theme/language switching + close at 360/390/1280 in light/dark.
- L11 (user feedback): Light-mode ambient background was too vivid on mobile and hurt readability. Softened the light Dither palette to pastel rose/lilac tints, lowered its opacity in light theme (mobile home 50% vs 70%), and strengthened the light canvas overlay; verified mobile 390 and desktop 1280 light.
