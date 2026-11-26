/**
 * URL shapes for the two languages.
 *
 * One rule, and every internal link in the site goes through it: internal
 * paths are always written in their English form (`/products/`), and
 * `pathFor()` puts the prefix on. A link that hardcodes `/zh/...` is a bug,
 * because it has no English twin; a link that hardcodes `/products/...` is a
 * bug too, because it drops a Chinese reader back into English.
 */
import { DEFAULT_LOCALE, LOCALES, type Locale } from './config';

/** `/products/` + `zh` → `/zh/products/`. The English path is returned as-is. */
export function pathFor(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}/` : `/${locale}${path}`;
}

/**
 * The inverse, for the language switch: whatever page the reader is on, the
 * other language's URL is the same path without (or with) the prefix.
 *
 * `/zh` and `/zh/` both map to `/`, because the prefix without a trailing
 * slash is not a route the site serves — it is what a reader types.
 */
export function stripLocale(pathname: string): string {
  for (const locale of LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    const prefix = `/${locale}`;
    if (pathname === prefix) return '/';
    if (pathname.startsWith(prefix + '/')) return pathname.slice(prefix.length);
  }
  return pathname;
}
