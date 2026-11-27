/**
 * The languages this site is written in.
 *
 * `en` is the default and lives at the site root (`/products/`). Every other
 * language lives under its own prefix (`/zh/products/`, `/ja/products/`,
 * `/ko/products/`) — see `docs/design/70-i18n.md` for why the prefix is a
 * directory and not a query, a cookie or a client-side switch.
 *
 * Adding a language means a row here, a table in `ui.ts`, its voice and legal
 * documents, its product text in `data/*.<locale>.json`, and one folder of
 * four-line page files. Nothing else: the templates are locale-blind, and the
 * build refuses to ship a language with a record missing.
 */
/**
 * The locale code is also the URL segment, so it must stay lowercase and
 * URL-safe: `zh-hant` lives at `/zh-hant/` while its language tag is the
 * correctly-cased `zh-Hant` (see HTML_LANG below). Everything else in the
 * system keys off this list.
 *
 * Order is the switch's order. The two Chinese variants sit together because
 * they are the same language written two ways — a reader looking for one of
 * them should not have to walk past Japanese and Korean to find it. After
 * that, the larger audience first.
 */
export const LOCALES = ['en', 'zh', 'zh-hant', 'ja', 'ko'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/**
 * `<html lang>`. Chinese is tagged `zh-Hans` rather than `zh` or `zh-CN`:
 * the script (simplified) is what differs from `zh-Hant`, and the territory
 * does not, because nothing here is locale-specific to one country.
 */
export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
  ja: 'ja',
  ko: 'ko',
  'zh-hant': 'zh-Hant',
};

/** `hreflang` values. Same as HTML_LANG, kept separate so the two can differ. */
export const HREFLANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
  ja: 'ja',
  ko: 'ko',
  'zh-hant': 'zh-Hant',
};

/** `og:locale` uses the underscore form and names a territory. */
export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
  'zh-hant': 'zh_TW',
};

/**
 * How a sentence ends in each language, which is a typographic fact and not a
 * style choice: Chinese and Japanese end a sentence with `。？！` and put no
 * space after it, English and Korean use `.?!` and do. The product detail page
 * splits each feature into a bold head sentence and the detail that follows it,
 * so it reads this instead of testing for a language by name.
 */
export const SENTENCE_END: Record<Locale, 'fullwidth' | 'latin'> = {
  en: 'latin',
  zh: 'fullwidth',
  ja: 'fullwidth',
  ko: 'latin',
  'zh-hant': 'fullwidth',
};
