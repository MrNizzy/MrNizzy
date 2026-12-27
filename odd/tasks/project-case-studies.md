# Project case studies

Add a case-study route for every project so the work can be understood beyond the gallery card.

## Specs

### S1 — Project case studies
User scope (approved): "**Casos de estudio por proyecto** (mi recomendación principal) — Hoy `/projects` es una grilla de tarjetas; al hacer clic en un proyecto se podría abrir `/projects/:slug` con contexto, problema, rol, decisiones técnicas, stack, imágenes y resultados. Aplica a los proyectos privados Android sin enlazar repos: se puede contar el proceso y arquitectura. Mantiene el grid y filtros actuales, con URLs compartibles y navegación atrás."

User approval: "ok, continuemos con ello"

Acceptance: every project has a unique stable slug and bilingual case study (challenge, approach, highlights) built from verified project facts; `/projects/:slug` renders a responsive, accessible editorial case study with back navigation, screenshot, status, stack and links; the Projects grid links cards to their case study without breaking existing links/filters; unknown slugs fall back to 404.

## Tasks

- T1 — S1 — Project slugs/content, case-study route and page, Projects card links, tests — worker/parent — commit: ed25732

## Log

- L1 (user): "ok, continuemos con ello"
- L2 (approved scope): The first plan item is project case studies; CV/meta, writing and command palette remain future items.
- L3 (done): All 13 projects now have unique slugs and bilingual challenge/approach/highlights. `/projects/:slug` renders the case study page with 404 fallback; Projects cards link title/screenshot/action to it while preserving external links/status/filters. Verified mobile 390 and desktop 1280 light/dark, unknown slug 404, 30 tests passing.
