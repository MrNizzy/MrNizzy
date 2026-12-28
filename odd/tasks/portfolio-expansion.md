# Portfolio expansion: content, URL state, Now, printable CV and PWA

Add the five approved portfolio improvements.

## Specs

### S1 — Sync Projects with CV
User scope (approved): "1. **Sincronizar Proyectos con el CV** — El CV incluye **Froggy Cam** y **ngx-icons-extra**, pero no están en el grid de `/projects`... Agregarlos como proyectos + caso de estudio mantiene portfolio y CV 100 % alineados."

### S2 — Shareable URL filters
User scope (approved): "2. **Filtros compartibles por URL** — Guardar filtros de Proyectos/Recursos en query params (`?category=mobile`, `?sort=newest`, búsqueda) y conservarlos al volver desde un caso de estudio."

### S3 — Now page
User scope (approved): "3. **Página “Now”** — Un bloque corto y actualizable con tu foco actual: apps Android offline-first, proyectos open source, qué estás aprendiendo y disponibilidad (si quieres mostrarla)."

### S4 — Printable web CV
User scope (approved): "4. **CV web imprimible (`/cv`)** — Versión HTML semántica de tu CV (experiencia, educación, certificación, skills, idiomas) con estilos `@media print` y botón de descarga del PDF."

### S5 — Real PWA / offline
User scope (approved): "5. **PWA real / offline** — Ya tienes manifest e iconos; faltaría service worker para cachear shell y PDFs, con fallback offline y soporte “instalar app”."

User approval: "Ok, me parece las 5"

## Tasks

- T1 — S1 — Add Froggy Cam and ngx-icons-extra projects + case studies, SVG banners, sitemap URLs, tests — worker/parent — commit: 6703565
- T2 — S2 — URL query state for Project/Resources filters and preserve state through case studies — worker — commit: b0d440a
- T3 — S3/S4 — Now page, printable /cv page, metadata, menu route and tests — worker — commit: 662500c
- T4 — S5 — Service worker, offline page, registration and tests — worker — commit: 020e525
- T5 — integration verification, visual checks and commits — parent — commit: 020e525

## Log

- L1 (user): "Ok, me parece las 5"
- L2 (scope): Implement all five previously proposed features: CV project sync, URL filter state, Now page, printable CV route, PWA/offline service worker.
- L3 (done): 4 work-unit commits landed on feat/portfolio-expansion: projects sync (6703565), URL state (b0d440a), Now + CV + metadata + menu (662500c), PWA offline (020e525). Validation: 89 tests across 11 files pass, lint 0 errors/0 warnings, build passes; mobile 390 and desktop 1280 visual checks for /now, /cv, projects filters and SVG banners; service worker active (mrnizzy-static-v1) and offline navigation to /now renders the SPA shell.
