# CV downloads and localized page metadata

Publish the CV PDFs and give every route localized metadata, share cards and structured data.

## Specs

### S1 — Downloadable CV
User scope (approved): "**CV descargable + compartir enriquecido** — Publicar `cv.pdf` generado desde el LaTeX que ya mantienes y añadir un botón “Descargar CV” en Home/About. Añadir títulos y `meta description` localizados por ruta, Open Graph/Twitter card con imagen y JSON-LD `Person`. Hoy el título es global y al compartir un enlace la vista previa no comunica el proyecto/rol."

User approval: "Continua con ello"

Acceptance: English and Spanish CV PDFs are published under `public/` from the maintained LaTeX PDFs; Home and About expose a localized Download CV action pointing to the matching language PDF; target is 44px; no invented CV content.

### S2 — Localized route metadata, Open Graph/Twitter and JSON-LD
User scope (same approved bullet): per-route titles and descriptions localized EN/ES for Home, Projects, each project case study, About, Resources, Contact, Privacy and 404; canonical + Open Graph + Twitter tags updated on route/language change; generated 1200×630 share image; JSON-LD Person/WebSite/WebPage/project CreativeWork using the verified site origin `https://mrnizzy.pages.dev`; 404 sets noindex and removes canonical.

## Tasks

- T1 — S1 — Publish EN/ES CV PDFs and localized download links on Home/About — parent/worker — commit: 3f49d8c
- T2 — S2 — Route metadata module/component, static OG defaults, share image, JSON-LD and tests — parent/worker — commit: 3f49d8c

## Log

- L1 (user): "Continua con ello"
- L2 (approved plan): CV links, localized route meta, Open Graph/Twitter and JSON-LD Person, verified site origin https://mrnizzy.pages.dev from the previous README.
- L3 (done): 3f49d8c ships public CV PDFs (EN/ES), generated 1200x630 og-image.png, Home/About download actions, src/seo/siteMeta.ts + RouteMetadata, static index fallback and 9 metadata tests. 39 tests pass, lint/build pass; browser-verified home/about/project/404 metadata, live ES switch, noindex 404 and 44px CV links.
