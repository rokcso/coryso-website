/** Small formatting helpers shared by templates. */

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** '2026-08' → 'August 2026'. */
export function formatMonth(value: string): string {
  const [year, month] = value.split('-');
  const index = Number(month) - 1;
  if (!MONTHS[index]) return value;
  return `${MONTHS[index]} ${year}`;
}

/** '2026-08' → 'Aug 2026'. Used where space is tight. */
export function formatMonthShort(value: string): string {
  const [year, month] = value.split('-');
  const index = Number(month) - 1;
  if (!MONTHS[index]) return value;
  return `${MONTHS[index].slice(0, 3)} ${year}`;
}

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

/**
 * Prose spells small numbers, status lines keep digits. "Nine of them are
 * running" reads like a sentence; "9 live" reads like a readout.
 */
export function spellNumber(value: number): string {
  return WORDS[value] ?? String(value);
}

/** Upper-cases the first character. Used where a spelled number opens a sentence. */
export function capFirst(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
