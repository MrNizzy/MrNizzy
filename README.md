# MrNizzy — Home concept

A mobile-first, dark Home concept for MrNizzy, built with React, Vite, TypeScript and Tailwind CSS v4. The visual direction is a retro departure board crossed with a dithered signal: split-flap role tiles, square pixel markers, glass panels and a subtle WebGL dither backdrop.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 via `@tailwindcss/vite`
- React Bits components vendored locally with zero runtime dependencies (`Dither`, `SplitFlapText`, `PixelCard`, `Counter`, `StarBorder`)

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

CI runs the same lint, unit test and production build steps for pull requests and `main`.

## Build

```bash
pnpm build
pnpm preview
```

## Structure

- `src/data/home.ts` — Home content, experience, selected work, tools, off-clock items and contact channels
- `src/components/` — Home sections and small inline icons
- `src/components/reactbits/` — Vendored React Bits components and `LICENSE.md`
- `public/` — profile photo renditions, favicons, tool icons and screenshots

## React Bits attribution

The components in `src/components/reactbits/` are adapted from [React Bits](https://reactbits.dev) by David Haz. They are licensed under MIT + Commons Clause; see `src/components/reactbits/LICENSE.md` for the full notice. The components are not sold or redistributed as a standalone component library.
