/**
 * The two languages this site is written in.
 *
 * `en` is the default and lives at the site root (`/products/`). `zh` lives
 * under a locale prefix (`/zh/products/`) — see `docs/design/70-i18n.md` for
 * why the prefix is a directory and not a query, a cookie or a client-side
 * switch.
 *
 * Adding a third language means adding it here, adding its string table in
 * `ui.ts`, its product text in `data/*.<locale>.json`, and one folder of
 * four-line page files. Nothing else: the templates are locale-blind.
 */
export const LOCALES = ['en', 'zh'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/** The other language, used by the language switch and the hreflang pair. */
export function otherLocale(locale: Locale): Locale {
  return locale === DEFAULT_LOCALE ? 'zh' : 'en';
}

/**
 * `<html lang>`. Chinese is tagged `zh-Hans` rather than `zh` or `zh-CN`:
 * the script (simplified) is what differs from `zh-Hant`, and the territory
 * does not, because nothing here is locale-specific to one country.
 */
export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
};

/** `hreflang` values. Same as HTML_LANG, kept separate so the two can differ. */
export const HREFLANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
};

/** `og:locale` uses the underscore form and names a territory. */
export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
};
