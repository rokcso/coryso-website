/** Primary navigation. Single source for labels, order and targets. */
export const nav = [
  { href: '/products/', label: 'Products', external: false },
  { href: '/graveyard/', label: 'Graveyard', external: false },
  { href: '/studio/', label: 'Studio', external: false },
  { href: 'https://rokcso.com', label: 'Writing', external: true },
] as const;

export type NavItem = (typeof nav)[number];

/** True when `path` is the current section (so the tab bar can mark it). */
export function isCurrent(sectionHref: string, path: string): boolean {
  if (sectionHref === 'https://rokcso.com') return false;
  const base = sectionHref.replace(/\/$/, '');
  return path === sectionHref || path.startsWith(base + '/');
}
