# Command palette / global search

Add a keyboard-first global search across pages, projects and resources.

## Specs

### S1 — Command palette / global search
User scope (approved): "**Command palette / búsqueda global (`Ctrl/Cmd + K`)** — Buscar páginas, proyectos y recursos con teclado, con el guiño retro/departure-board y sin salir del teclado. Encaja bien con la identidad visual y reutiliza los datos que ya tienes; también se podría aplicar “/” para enfocar el buscador de recursos."

User approval: "Hagamos eso" (recommended order: command palette → cleanup → sitemap/robots → push + PR).

Acceptance: `Ctrl/Cmd + K` opens a modal command palette; header search trigger (desktop/tablet) and thumb-reachable mobile trigger open it too; search is accent-insensitive and bilingual across static pages, all projects/case studies and all resources; keyboard ArrowUp/ArrowDown/Enter/Escape and mouse selection work; results grouped and announced; empty/default state shows pages; no-results state is clear; focus enters the input, traps in the dialog and returns to the trigger; background scroll locks; tokens follow light/dark; 44px targets; no new dependencies. On `/resources`, pressing `/` (when not already typing in a field or holding modifiers) focuses the resources search input and prevents the slash character from being typed.

## Tasks

- T1 — S1 — Search index/scoring, CommandPalette dialog, triggers/shortcut, StaggeredMenu trigger, tests — worker/parent — commit: 7811de5

## Log

- L1 (user): "Hagamos eso"
- L2 (approved plan): Command palette is the first step; cleanup, sitemap/robots and push + PR follow.
- L3 (user): "Agreguemos esto también: Command palette / búsqueda global (Ctrl/Cmd + K) ... también se podría aplicar “/” para enfocar el buscador de recursos."
- L4 (done): 7811de5 implements bilingual accent-insensitive search across pages/projects/resources, accessible modal palette, Cmd/Ctrl+K, desktop header trigger, mobile floating trigger and Resources "/" shortcut. 61 tests pass; lint/build pass; visual verification at 1280 light and 390 dark.
