/**
 * Small formatting helpers shared by templates.
 *
 * Only date formatting lives here. Each language writes a date its own way —
 * English puts the month first, Chinese and Japanese do not separate the
 * number from the counter, Korean does — so the formats are a table rather
 * than a branch on the locale. A new language adds a line here and nothing
 * else has to know about it.
 */
import type { Locale } from '../i18n/config';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTH_FORMAT: Record<Locale, (year: string, month: number) => string> = {
  en: (year, month) => `${MONTHS[month - 1]} ${year}`,
  zh: (year, month) => `${year} 年 ${month} 月`,
  ja: (year, month) => `${year}年${month}月`,
  ko: (year, month) => `${year}년 ${month}월`,
  /* Taiwan writes the counters tight, where mainland Chinese puts a space
     around them. Two Chinese variants, two conventions. */
  'zh-hant': (year, month) => `${year}年${month}月`,
};

/** '2026-08' → 'August 2026' · '2026 年 8 月' · '2026年8月' · '2026년 8월'. */
export function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split('-');
  const index = Number(month);
  if (!MONTHS[index - 1]) return value;
  return MONTH_FORMAT[locale](year, index);
}
