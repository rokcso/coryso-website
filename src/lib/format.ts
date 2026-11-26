/**
 * Small formatting helpers shared by templates.
 *
 * Only date formatting lives here now. The two prose helpers that used to sit
 * beside it — spelled-out numbers and `capFirst` — are gone: with the labels
 * moved into the string table (`i18n/ui.ts`), status words arrive capitalised
 * already, and a spelled number was English-only by construction (Chinese has
 * no case to fix and its counted nouns need a classifier, not a prefix).
 */
import type { Locale } from '../i18n/config';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** '2026-08' → 'August 2026' · '2026 年 8 月'. */
export function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split('-');
  const index = Number(month) - 1;
  if (!MONTHS[index]) return value;
  return locale === 'zh' ? `${year} 年 ${Number(month)} 月` : `${MONTHS[index]} ${year}`;
}
