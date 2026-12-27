# Angular parity for the React portfolio

Bring CI/lint/tests, light theme with a System/Light/Dark selector, and low-performance mode from the Angular version; discard the resources dialog.

## Specs

### S1 — CI, lint and tests
User scope (approved): "**CI, lint y tests** — la versión Angular tenía suite de pruebas y el workflow `.github/workflows/ci.yml` corre `ng lint`, `ng build` y `ng test`. En la rama React no hay test runner ni lint y ese workflow todavía apunta a Angular: **si hacés push/PR ahora, CI falla**. Es lo primero que conviene resolver antes de publicar."

### S2 — Light theme and selector
User scope (approved): "**Tema claro y selector Sistema/Claro/Oscuro** — Angular tenía `ThemeService` + script pre-paint para evitar flash + preferencia persistida en `localStorage` (`theme`). La versión React es dark-only por concepto; si quieres paridad, hay que definir tokens claros y adaptar los componentes glass/Dither."

### S3 — Low-performance mode
User scope (approved): "**Modo de bajo rendimiento** — Angular detectaba `save-data`, poca memoria/cores, WebGL por software y frames lentos (`data-perf="low"`) para simplificar vidrio/animaciones. React solo contempla `prefers-reduced-motion`, pausa por `visibilitychange`, límite de DPR y fallback WebGL2."

### S4 — Resources dialog is out of scope
User scope (approved): "el del dialogo descartemoslo"

## Tasks

- T1 — S1 — CI, lint, Vitest test suite and workflow — worker/parent — commit: pending
- T2 — S2 — Light theme tokens, pre-paint script, ThemeProvider and System/Light/Dark selector — parent — commit: pending
- T3 — S3 — Low-performance detection, `data-perf="low"` styling and background adaptation — parent — commit: pending

## Log

- L1 (user): "Hagamos los 3 primeros, el del dialogo descartemoslo"
- L2 (prior user): "¿Falta algo para traer de la otra versión?"
- L3 (decision): The three approved items are the proposed CI/lint/tests, light theme + System/Light/Dark selector, and low-performance mode. The resources detail dialog is explicitly discarded.
