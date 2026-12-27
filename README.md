# MrNizzy portfolio

Personal portfolio for MrNizzy (Brallan Hernandez), a systems engineer and full-stack developer. The site presents selected projects and case studies, experience, resources and contact channels in a responsive, bilingual interface.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 via `@tailwindcss/vite`
- React Router
- GSAP
- React Bits components vendored in `src/components/reactbits/`
- Vitest, Testing Library and ESLint

## Development

```bash
pnpm install
pnpm dev
```

## Checks

```bash
pnpm lint
pnpm test
pnpm build
```

## Routes

- `/` — home
- `/projects` — project index
- `/projects/:slug` — project case study
- `/about` — about and experience
- `/resources` — curated resources
- `/contact` — contact channels
- `/privacy` — privacy policy
- Any unknown route renders the 404 page

## Key features

- English/Spanish i18n with persisted language preference and `<html lang>` sync
- System, Light and Dark theme preferences
- Low-performance mode that trims heavy visual effects on slow devices
- Command palette with `Cmd/Ctrl+K`, plus a `/` shortcut on the resources page
- Bilingual project case studies with screenshots and links
- CV downloads in English and Spanish
- Route metadata, Open Graph/Twitter cards and JSON-LD structured data

## Structure

- `src/pages/` — route-level pages
- `src/components/` — shared UI sections and components
- `src/components/reactbits/` — vendored React Bits components and `LICENSE.md`
- `src/data/` — projects, home content, resources and document paths
- `src/i18n/`, `src/theme/`, `src/performance/` — context providers and hooks
- `src/seo/` — metadata, Open Graph and JSON-LD helpers
- `src/search/` — command palette search index
- `src/test/` — Vitest + Testing Library tests
- `public/` — CV PDFs (`cv-brallan-hernandez.pdf`, `cv-brallan-hernandez-es.pdf`), `og-image.png`, favicons/profile images, tool icons, project screenshots and `robots.txt`/`sitemap.xml`

## Assets

- CV PDFs in `public/` are served directly for language-specific downloads.
- `public/og-image.png` is the default social share image.
- Project screenshots live in `public/screenshots/`; tool icons live in `public/icons/`.
- Vendored React Bits components retain their license in `src/components/reactbits/LICENSE.md`.

## React Bits attribution

The components in `src/components/reactbits/` are adapted from [React Bits](https://reactbits.dev) by David Haz. They are licensed under MIT + Commons Clause; see `src/components/reactbits/LICENSE.md` for the full notice. The components are not sold or redistributed as a standalone component library.
