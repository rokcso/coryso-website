/**
 * Primary navigation. Single source for targets, order and labels.
 *
 * `path` is always the English form; `href` is put through `pathFor()` so a
 * reader on a Chinese page stays in Chinese. The label comes from the string
 * table, so this file holds no prose at all.
 */
import { pathFor } from '../i18n/paths';
import { ui } from '../i18n/ui';
import type { Locale } from '../i18n/config';

export const nav = [
  { path: '/products/', key: 'products', external: false },
  { path: '/graveyard/', key: 'graveyard', external: false },
  { path: '/studio/', key: 'studio', external: false },
  { path: 'https://rokcso.com', key: 'writing', external: true },
] as const;

export interface NavItem {
  href: string;
  label: string;
  external: boolean;
}

export function navFor(locale: Locale): NavItem[] {
  return nav.map((item) => ({
    href: item.external ? item.path : pathFor(locale, item.path),
    label: ui[locale].nav[item.key],
    external: item.external,
  }));
}

/** True when `path` is the current section (so the tab bar can mark it). */
export function isCurrent(sectionHref: string, path: string): boolean {
  if (sectionHref.startsWith('http')) return false;
  const base = sectionHref.replace(/\/$/, '');
  return path === sectionHref || path.startsWith(base + '/');
}
