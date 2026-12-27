export const COMMAND_PALETTE_ATTRIBUTE = 'data-command-palette';

const MENU_OPEN_SELECTOR = '.staggered-menu-wrapper[data-open]';
const COMMAND_PALETTE_SELECTOR = `[${COMMAND_PALETTE_ATTRIBUTE}]`;
const DIALOG_SELECTOR =
  '[role="dialog"][aria-modal="true"]:not([aria-hidden="true"])';

function resolveDocument(doc?: Document): Document | null {
  if (doc) return doc;
  return typeof document === 'undefined' ? null : document;
}

export function isStaggeredMenuOpen(doc?: Document): boolean {
  const target = resolveDocument(doc);
  return target ? Boolean(target.querySelector(MENU_OPEN_SELECTOR)) : false;
}

export function isCommandPaletteOpen(doc?: Document): boolean {
  const target = resolveDocument(doc);
  return target ? Boolean(target.querySelector(COMMAND_PALETTE_SELECTOR)) : false;
}

export function isModalLayerOpen(doc?: Document): boolean {
  const target = resolveDocument(doc);
  if (!target) return false;
  return (
    Boolean(target.querySelector(COMMAND_PALETTE_SELECTOR)) ||
    Boolean(target.querySelector(MENU_OPEN_SELECTOR)) ||
    Boolean(target.querySelector(DIALOG_SELECTOR))
  );
}
