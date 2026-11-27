/**
 * Translation stamps — the tool for the one gate the build cannot work out by
 * itself.
 *
 *   pnpm i18n:stamps                          report drift (same check the build runs)
 *   pnpm i18n:stamps --init                   bootstraps stamps that do not exist yet
 *   pnpm i18n:stamps --apply zh:outlast-ing   mark one record as re-read in one language
 *   pnpm i18n:stamps --apply ja:Oregex --force
 *
 * What a stamp is: `src` is the fingerprint of the English text the translation
 * was made from, `text` is the fingerprint of the translation itself. The build
 * fails when either disagrees with what is on disk:
 *
 *   · English edited, translation not  → `src` no longer matches
 *   · translation edited, not stamped  → `text` no longer matches
 *
 * The second rule is why `--apply` will not stamp a record whose translation is
 * byte-for-byte the one already stamped: a stamp that can be granted without
 * touching the translation is a rubber stamp, and this gate would then be
 * decoration. `--force` exists for the honest exception — an English fix that
 * lands in a word this language does not use — and it has to be typed out
 * deliberately, one record at a time.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { LOCALES, type Locale } from '../src/i18n/config.ts';
import { productFingerprint, graveFingerprint } from '../src/lib/fingerprint.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STAMPS = join(ROOT, 'src/data/i18n-stamps.json');

type Stamp = { src: string; text: string };
type StampBook = { products: Record<string, Record<string, Stamp>>; graves: Record<string, Record<string, Stamp>> };

type ProductRecord = {
  slug: string;
  tagline: string;
  summary: string;
  features: string[];
  metaTitle: string;
  cta: string;
};
type GraveRecord = { name: string; what: string; epitaph: string };

const read = (path: string) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));

const english = read('src/data/products.json').products as ProductRecord[];
const englishGraves = read('src/data/graveyard.json').graves as GraveRecord[];

const translated: Record<string, Record<string, ProductRecord>> = {};
const translatedGraves: Record<string, Record<string, GraveRecord>> = {};
for (const locale of LOCALES) {
  if (locale === 'en') continue;
  const raw = read(`src/data/products.${locale}.json`).products as Record<string, Partial<ProductRecord>>;
  translated[locale] = Object.fromEntries(Object.entries(raw).map(([slug, text]) => [slug, text as ProductRecord]));
  const rawGraves = read(`src/data/graveyard.${locale}.json`).graves as Record<
    string,
    Partial<GraveRecord>
  >;
  translatedGraves[locale] = Object.fromEntries(
    Object.entries(rawGraves).map(([name, text]) => [name, text as GraveRecord]),
  );
}

let book: StampBook;
try {
  const raw = JSON.parse(readFileSync(STAMPS, 'utf8'));
  book = { products: raw.products ?? {}, graves: raw.graves ?? {} };
} catch {
  book = { products: {}, graves: {} };
}

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const values = args.filter((a) => !a.startsWith('--'));
const apply = flag('--apply');
const init = flag('--init');
const force = flag('--force');

/** Locales that are not the source, in declaration order. */
const TARGETS = LOCALES.filter((l): l is Exclude<Locale, 'en'> => l !== 'en');

const stampOf = (kind: 'products' | 'graves', locale: string, key: string): Stamp | undefined =>
  book[kind][locale]?.[key];

const setStamp = (kind: 'products' | 'graves', locale: string, key: string, stamp: Stamp) => {
  book[kind][locale] ??= {};
  book[kind][locale][key] = stamp;
};

type Finding = { kind: 'products' | 'graves'; locale: string; key: string; problem: string };

function survey(): Finding[] {
  const findings: Finding[] = [];

  for (const locale of TARGETS) {
    for (const record of english) {
      const text = translated[locale]?.[record.slug];
      if (!text) continue; // a missing record is catalog.ts's job, not this one
      const stamp = stampOf('products', locale, record.slug);
      if (!stamp) {
        findings.push({ kind: 'products', locale, key: record.slug, problem: 'no stamp' });
        continue;
      }
      if (stamp.src !== productFingerprint(record)) {
        findings.push({ kind: 'products', locale, key: record.slug, problem: 'English changed since this was translated' });
      } else if (stamp.text !== productFingerprint(text)) {
        findings.push({ kind: 'products', locale, key: record.slug, problem: 'translation changed since it was stamped' });
      }
    }

    for (const record of englishGraves) {
      const text = translatedGraves[locale]?.[record.name];
      if (!text) continue;
      const stamp = stampOf('graves', locale, record.name);
      if (!stamp) {
        findings.push({ kind: 'graves', locale, key: record.name, problem: 'no stamp' });
        continue;
      }
      if (stamp.src !== graveFingerprint(record)) {
        findings.push({ kind: 'graves', locale, key: record.name, problem: 'English changed since this was translated' });
      } else if (stamp.text !== graveFingerprint(text)) {
        findings.push({ kind: 'graves', locale, key: record.name, problem: 'translation changed since it was stamped' });
      }
    }
  }

  return findings;
}

const label = (f: Finding) => `${f.locale}:${f.key}`;

if (init) {
  let added = 0;
  for (const locale of TARGETS) {
    for (const record of english) {
      const text = translated[locale]?.[record.slug];
      if (!text || stampOf('products', locale, record.slug)) continue;
      setStamp('products', locale, record.slug, {
        src: productFingerprint(record),
        text: productFingerprint(text),
      });
      added++;
    }
    for (const record of englishGraves) {
      const text = translatedGraves[locale]?.[record.name];
      if (!text || stampOf('graves', locale, record.name)) continue;
      setStamp('graves', locale, record.name, {
        src: graveFingerprint(record),
        text: graveFingerprint(text),
      });
      added++;
    }
  }
  write(book);
  console.log(`stamped ${added} record(s) that had none.`);
} else if (apply) {
  if (values.length === 0) {
    console.error('--apply needs at least one locale:key, e.g. --apply zh:outlast-ing');
    process.exit(2);
  }

  const refused: string[] = [];
  for (const target of values) {
    const [locale, ...rest] = target.split(':');
    const key = rest.join(':');
    if (locale === 'en') {
      console.error(`${target}: English is the source, it carries no stamp.`);
      process.exit(2);
    }
    if (!TARGETS.includes(locale as Exclude<Locale, 'en'>)) {
      console.error(`${target}: unknown locale "${locale}".`);
      process.exit(2);
    }

    const product = english.find((p) => p.slug === key);
    const grave = englishGraves.find((g) => g.name === key);

    if (product) {
      const text = translated[locale]?.[key];
      if (!text) {
        console.error(`${target}: no ${locale} text exists for this product yet.`);
        process.exit(2);
      }
      const previous = stampOf('products', locale, key);
      const textNow = productFingerprint(text);
      if (previous && previous.text === textNow && !force) {
        refused.push(`${target} (translation unchanged — edit it, or pass --force if the English fix does not apply here)`);
        continue;
      }
      setStamp('products', locale, key, { src: productFingerprint(product), text: textNow });
      console.log(`stamped ${target}`);
    } else if (grave) {
      const text = translatedGraves[locale]?.[key];
      if (!text) {
        console.error(`${target}: no ${locale} text exists for this grave yet.`);
        process.exit(2);
      }
      const previous = stampOf('graves', locale, key);
      const textNow = graveFingerprint(text);
      if (previous && previous.text === textNow && !force) {
        refused.push(`${target} (translation unchanged — edit it, or pass --force)`);
        continue;
      }
      setStamp('graves', locale, key, { src: graveFingerprint(grave), text: textNow });
      console.log(`stamped ${target}`);
    } else {
      console.error(`${target}: no product slug or grave name matches "${key}".`);
      process.exit(2);
    }
  }

  if (refused.length) {
    console.error('\nrefused:');
    for (const line of refused) console.error(`  · ${line}`);
  }
  write(book);
  if (refused.length) process.exit(1);
} else {
  const findings = survey();
  if (findings.length === 0) {
    console.log('all translations are current.');
    process.exit(0);
  }
  console.error('translations are out of date:\n');
  for (const f of findings) console.error(`  · ${label(f)} — ${f.problem}`);
  console.error('\nupdate the text, then stamp what you re-read:');
  console.error(`  pnpm i18n:stamps --apply ${findings.slice(0, 2).map(label).join(' ')} …`);
  process.exit(1);
}

function write(value: StampBook) {
  const sorted = <T>(map: Record<string, T>): Record<string, T> =>
    Object.fromEntries(Object.entries(map).sort(([a], [b]) => (a < b ? -1 : 1)));

  const ordered = {
    _note:
      'Fingerprints of the English each translation was made from, and of the translation itself. Written by ' +
      '`pnpm i18n:stamps --apply <locale>:<key>`, never by hand; the build fails when either side drifts. ' +
      '`src` = the English text this record translates, `text` = the translation as stamped.',
    products: Object.fromEntries(
      Object.entries(value.products)
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([locale, records]) => [locale, sorted(records)]),
    ),
    graves: Object.fromEntries(
      Object.entries(value.graves)
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([locale, records]) => [locale, sorted(records)]),
    ),
  };

  writeFileSync(STAMPS, `${JSON.stringify(ordered, null, 2)}\n`, 'utf8');
}
