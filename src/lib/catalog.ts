/**
 * Single source of truth for products and graves, in every language.
 *
 * Every rule here is a build-time assertion, not a convention. If the data
 * drifts, `astro build` fails — which is the entire point (see 99 §4 G2).
 *
 * The language split is one-way: `products.json` owns every fact that is not
 * language (slug, name, url, icon, month, kind, platform), and
 * `products.zh.json` owns only the five fields a translator touches, keyed by
 * slug. A product therefore cannot exist in one language and not the other,
 * cannot disagree with itself about its URL, and cannot ship a stale Chinese
 * page when the English is edited — the build stops instead.
 *
 * The length bounds differ per language on purpose. 120–155 characters is a
 * search-result snippet in English; the same sentence in Chinese occupies
 * roughly twice the width per character, so the honest bound is 45–90. Using
 * one number for both would have forced either padding or truncation. The
 * Chinese `metaTitle` and `cta` get more room for the opposite reason: they
 * name a product in Latin ("Feishu Document Creator", "arcletcopier.com") and
 * then say something around it in Chinese, so they carry two scripts' worth of
 * characters without carrying two scripts' worth of width.
 */
import { z } from 'zod';
import productsRaw from '../data/products.json';
import graveyardRaw from '../data/graveyard.json';
import productsZhRaw from '../data/products.zh.json';
import productsJaRaw from '../data/products.ja.json';
import productsKoRaw from '../data/products.ko.json';
import productsZhHantRaw from '../data/products.zh-hant.json';
import stampsRaw from '../data/i18n-stamps.json';
import graveyardZhRaw from '../data/graveyard.zh.json';
import graveyardJaRaw from '../data/graveyard.ja.json';
import graveyardKoRaw from '../data/graveyard.ko.json';
import graveyardZhHantRaw from '../data/graveyard.zh-hant.json';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '../i18n/config';
import { productFingerprint, graveFingerprint } from './fingerprint';

interface TextBounds {
  tagline: [number, number];
  /** Feeds the visible summary, <meta description>, and JSON-LD description. */
  summary: [number, number];
  metaTitle: [number, number];
  cta: [number, number];
  featureMin: number;
}

const TEXT_BOUNDS: Record<Locale, TextBounds> = {
  en: { tagline: [20, 60], summary: [120, 155], metaTitle: [20, 60], cta: [8, 28], featureMin: 30 },
  zh: { tagline: [8, 30], summary: [45, 95], metaTitle: [8, 40], cta: [4, 22], featureMin: 14 },
  ja: { tagline: [12, 36], summary: [50, 100], metaTitle: [16, 44], cta: [6, 22], featureMin: 18 },
  ko: { tagline: [12, 36], summary: [60, 115], metaTitle: [16, 46], cta: [6, 24], featureMin: 20 },
  /* Traditional Chinese shares Chinese's dense-width economics; the metaTitle
     floor is one step wider because Taiwan product names run longer
     ("Raycast 擴充功能"). */
  'zh-hant': { tagline: [8, 30], summary: [45, 95], metaTitle: [8, 44], cta: [4, 22], featureMin: 14 },
};

/** The five translated fields, bounded for one language. */
function textSchema(locale: Locale) {
  const b = TEXT_BOUNDS[locale];
  return z.object({
    tagline: z.string().min(b.tagline[0]).max(b.tagline[1]),
    summary: z.string().min(b.summary[0]).max(b.summary[1]),
    features: z.array(z.string().min(b.featureMin)).min(3).max(5),
    metaTitle: z.string().min(b.metaTitle[0]).max(b.metaTitle[1]),
    cta: z.string().min(b.cta[0]).max(b.cta[1]),
  });
}

/** Shared by every language: the facts a translator never rewrites. */
const ProductBaseSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase kebab-case'),
  name: z.string().min(1).max(80),
  kind: z.enum(['extension', 'webapp', 'raycast', 'theme', 'selfhosted']),
  status: z.enum(['live', 'beta', 'retired']),
  applicationCategory: z.string().min(1),
  operatingSystem: z.string().min(1),
  url: z.string().url(),
  /** null means: no icon asset exists, render the monogram tile instead. */
  icon: z.string().nullable(),
  launched: z.string().regex(/^\d{4}-\d{2}$/),
});

const ProductSchema = ProductBaseSchema.extend(textSchema(DEFAULT_LOCALE).shape);

const GraveSchema = z.object({
  name: z.string().min(1),
  what: z.string().min(10),
  epitaph: z.string().min(5),
  archive: z.string().url().optional(),
});

/** A grave's Chinese text. A retired project has no slug, so its name is the key. */
const GraveTextSchema = z.object({
  what: z.string().min(8),
  epitaph: z.string().min(6),
});

const ProductsSchema = z
  .array(ProductSchema)
  .min(1)
  .superRefine((items, ctx) => {
    const slugs = new Set<string>();
    const summaries = new Set<string>();
    const names = new Set<string>();
    // Any feature text shared by two products is boilerplate, not a fact.
    const featureSeen = new Map<string, string>();

    items.forEach((item, index) => {
      if (slugs.has(item.slug)) {
        ctx.addIssue({ code: 'custom', path: [index, 'slug'], message: `duplicate slug "${item.slug}"` });
      }
      slugs.add(item.slug);

      if (names.has(item.name.toLowerCase())) {
        ctx.addIssue({ code: 'custom', path: [index, 'name'], message: `duplicate name "${item.name}"` });
      }
      names.add(item.name.toLowerCase());

      // G2: the summary is the only description. It must not repeat.
      const key = item.summary.trim().toLowerCase();
      if (summaries.has(key)) {
        ctx.addIssue({ code: 'custom', path: [index, 'summary'], message: `duplicate summary on "${item.slug}"` });
      }
      summaries.add(key);

      item.features.forEach((feature, f) => {
        const fkey = feature.trim().toLowerCase();
        const owner = featureSeen.get(fkey);
        if (owner) {
          ctx.addIssue({
            code: 'custom',
            path: [index, 'features', f],
            message: `feature text is shared with "${owner}" — that is boilerplate, not a fact`,
          });
        }
        featureSeen.set(fkey, item.slug);
      });
    });
  });

const GravesSchema = z.array(GraveSchema).min(1).superRefine((items, ctx) => {
  const seen = new Set<string>();
  items.forEach((item, index) => {
    const key = item.name.toLowerCase();
    if (seen.has(key)) {
      ctx.addIssue({ code: 'custom', path: [index, 'name'], message: `duplicate grave "${item.name}"` });
    }
    seen.add(key);
  });
});

function parse<T extends z.ZodTypeAny>(schema: T, raw: unknown, label: string): z.infer<T> {
  const result = schema.safeParse(raw);
  if (!result.success) {
    const lines = result.error.issues.map(
      (issue) => `  · ${issue.path.join('.') || '(root)'}: ${issue.message}`,
    );
    throw new Error(`${label} failed validation —— build stopped:\n${lines.join('\n')}`);
  }
  return result.data;
}

export type ProductText = z.infer<ReturnType<typeof textSchema>>;
export type Product = z.infer<typeof ProductSchema>;
export type Grave = z.infer<typeof GraveSchema>;

export const products: Product[] = parse(ProductsSchema, productsRaw.products, 'products.json');
export const graves: Grave[] = parse(GravesSchema, graveyardRaw.graves, 'graveyard.json');

/* ---- translated text ----------------------------------------------------
   Two rules that only matter once there is a second language, and both are
   build-time: every English record must have a translation, and no translation
   may survive a product that was removed.
   ------------------------------------------------------------------------ */
const TRANSLATED_LOCALES = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

/**
 * The raw data for each translated language, one row apiece. Adding a language
 * is a row here, a table in `ui.ts` and a folder of routes — the pipeline below
 * is not told how many there are.
 */
const PRODUCTS_RAW: Record<string, unknown> = {
  zh: productsZhRaw.products,
  ja: productsJaRaw.products,
  ko: productsKoRaw.products,
  'zh-hant': productsZhHantRaw.products,
};
const GRAVES_RAW: Record<string, unknown> = {
  zh: graveyardZhRaw.graves,
  ja: graveyardJaRaw.graves,
  ko: graveyardKoRaw.graves,
  'zh-hant': graveyardZhHantRaw.graves,
};

/** Fails the build while listing everything missing, not just the first gap. */
function assertSameRecordSet(
  owners: string[],
  translations: Record<string, unknown>,
  label: string,
): void {
  const known = new Set(owners);
  const missing = owners.filter((key) => !(key in translations));
  const extra = Object.keys(translations).filter((key) => !known.has(key));
  if (missing.length === 0 && extra.length === 0) return;

  const lines = [
    ...missing.map((key) => `  · missing: "${key}" has no ${label} text`),
    ...extra.map((key) => `  · stale: "${key}" is not in the English data`),
  ];
  throw new Error(`${label} does not match the English records —— build stopped:\n${lines.join('\n')}`);
}

/* The two checks the English data already gets, run again on every
   translation: a translator working record by record is exactly how two
   products end up sharing a sentence. */
function assertDistinctText(items: Product[], label: string): void {
  const summaries = new Map<string, string>();
  const features = new Map<string, string>();
  const lines: string[] = [];

  for (const item of items) {
    const summaryKey = item.summary.trim().toLowerCase();
    const summaryOwner = summaries.get(summaryKey);
    if (summaryOwner) lines.push(`  · ${item.slug}: summary repeats "${summaryOwner}"`);
    summaries.set(summaryKey, item.slug);

    for (const feature of item.features) {
      const featureKey = feature.trim().toLowerCase();
      const featureOwner = features.get(featureKey);
      if (featureOwner) {
        lines.push(`  · ${item.slug}: feature text repeats "${featureOwner}"`);
      }
      features.set(featureKey, item.slug);
    }
  }

  if (lines.length) throw new Error(`${label} —— build stopped:\n${lines.join('\n')}`);
}

/** A feature list is one fact per feature; every language must list the same facts. */
function assertSameFeatureCount(english: Product[], translated: Product[], label: string): void {
  english.forEach((product, index) => {
    const other = translated[index];
    if (other.features.length !== product.features.length) {
      throw new Error(
        `${label} —— build stopped:\n` +
          `  · ${product.slug}: ${other.features.length} features against ` +
          `${product.features.length} in products.json`,
      );
    }
  });
}

const productsByLocale = { en: products } as Record<Locale, Product[]>;
const gravesByLocale = { en: graves } as Record<Locale, Grave[]>;

for (const locale of TRANSLATED_LOCALES) {
  const productLabel = `products.${locale}.json`;
  const productText = parse(
    z.record(z.string(), textSchema(locale)),
    PRODUCTS_RAW[locale],
    productLabel,
  );
  assertSameRecordSet(products.map((p) => p.slug), productText, productLabel);

  const translated = products.map((product) => ({ ...product, ...productText[product.slug] }));

  assertDistinctText(translated, `${productLabel} shares text between records`);
  assertSameFeatureCount(products, translated, productLabel);
  productsByLocale[locale] = translated;

  const graveLabel = `graveyard.${locale}.json`;
  const graveText = parse(z.record(z.string(), GraveTextSchema), GRAVES_RAW[locale], graveLabel);
  assertSameRecordSet(graves.map((g) => g.name), graveText, graveLabel);
  gravesByLocale[locale] = graves.map((grave) => ({ ...grave, ...graveText[grave.name] }));
}

export const liveProducts = products.filter((p) => p.status === 'live');

/** The records for one language. Everything downstream takes a locale. */
export function productsFor(locale: Locale): Product[] {
  return productsByLocale[locale];
}

export function liveProductsFor(locale: Locale): Product[] {
  return productsByLocale[locale].filter((p) => p.status === 'live');
}

export function gravesFor(locale: Locale): Grave[] {
  return gravesByLocale[locale];
}

/* ---- translation stamps -------------------------------------------------
   The one thing no structural check can see: the English was rewritten and the
   translations were not. A record's stamp holds the fingerprint of the English
   it was made from, so the ordinary copy edit — three words in a summary —
   stops the build instead of shipping translations that disagree.

   It cuts both ways. A translation edited without being stamped fails too,
   which is what keeps `pnpm i18n:stamps --apply` from being a rubber stamp:
   the command refuses to stamp a record whose translation has not changed.
   ------------------------------------------------------------------------ */
const StampSchema = z.object({ src: z.string().length(8), text: z.string().length(8) });
const StampsSchema = z.object({
  products: z.record(z.string(), z.record(z.string(), StampSchema)),
  graves: z.record(z.string(), z.record(z.string(), StampSchema)),
});
const stamps = parse(StampsSchema, stampsRaw, 'i18n-stamps.json');

function assertTranslationsCurrent(): void {
  const lines: string[] = [];

  const check = (
    kind: 'products' | 'graves',
    locale: Locale,
    key: string,
    source: string,
    text: string,
  ) => {
    const stamp = stamps[kind][locale]?.[key];
    if (!stamp) {
      lines.push(`  · ${locale}: ${key} — never stamped; run pnpm i18n:stamps --init if this text is current`);
    } else if (stamp.src !== source) {
      lines.push(`  · ${locale}: ${key} — the English changed after this was translated`);
    } else if (stamp.text !== text) {
      lines.push(`  · ${locale}: ${key} — the translation changed without being re-read`);
    }
  };

  for (const locale of LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    for (const product of products) {
      const translated = productsByLocale[locale].find((p) => p.slug === product.slug);
      if (!translated) continue;
      check('products', locale, product.slug, productFingerprint(product), productFingerprint(translated));
    }
    for (const grave of graves) {
      const translated = gravesByLocale[locale].find((g) => g.name === grave.name);
      if (!translated) continue;
      check('graves', locale, grave.name, graveFingerprint(grave), graveFingerprint(translated));
    }
  }

  if (lines.length === 0) return;
  throw new Error(
    'translations are out of date —— build stopped:\n' +
      `${lines.join('\n')}\n` +
      '  Read the English, update the translation, then stamp what you re-read:\n' +
      '    pnpm i18n:stamps --apply <locale>:<key>',
  );
}

assertTranslationsCurrent();

/** The most recently launched live product, in the caller's language. */
export function newestProductFor(locale: Locale): Product {
  return [...liveProductsFor(locale)].sort((a, b) => (a.launched < b.launched ? 1 : -1))[0];
}

/** Every icon is rasterised to 128px WebP by scripts/icons.mjs before the build. */
export function iconSrc(product: Product): string | null {
  if (!product.icon) return null;
  const base = product.icon.replace(/\.[^.]+$/, '');
  return `/icons/${base}.webp`;
}

/* ---- icon genre ----------------------------------------------------------
   The source art is two genres and both are honest: a mark on transparency, or
   artwork that carries its own opaque panel. The shell has to draw them
   differently — a mark wants the tile's white ground and hairline, while a
   panel already *is* its frame, so painting the ground behind it puts two
   frames on one icon and leaves the panel's square corners standing inside the
   tile's radius with the ground showing through the gap.

   The genre is measured by scripts/icons.mjs, which writes the map next to the
   icons it generated. It is a generated file in a gitignored folder, so it is
   read rather than imported: absent (a build that skipped the pipeline), every
   icon falls back to `mark`, which is the pre-existing behaviour.
   ------------------------------------------------------------------------- */
export type IconGenre = 'mark' | 'fullbleed';

let genreMap: Record<string, IconGenre> | null = null;

function iconGenres(): Record<string, IconGenre> {
  if (genreMap) return genreMap;
  try {
    genreMap = JSON.parse(
      globalThis.process?.getBuiltinModule?.('node:fs').readFileSync(
        new URL('../../public/icons/genres.json', import.meta.url),
        'utf8',
      ),
    ) as Record<string, IconGenre>;
  } catch {
    genreMap = {};
  }
  return genreMap;
}

/** How an icon must be drawn: as a mark on the tile's ground, or edge to edge. */
export function iconGenre(product: Product): IconGenre {
  if (!product.icon) return 'mark';
  const base = product.icon.replace(/\.[^.]+$/, '');
  return iconGenres()[base] ?? 'mark';
}

/* ---- monogram -----------------------------------------------------------
   The fallback for a product with no icon asset: one letter on a hashed hue.

   The hue is a hash; the paint is not. Two rules, and both are enforced:

   1. The hue is clamped to 202–266 (blue → indigo → violet) instead of the
      whole circle. A hash that lands on a yellow produced a tile whose top
      stop measured 1.9:1 against its own white letter — a colour no contrast
      gate would pass if a person had chosen it, and this gate is hard. The
      hash now only decides *which* passing hue a name gets, never whether it
      passes. It is also the honest palette: this system has no yellow in it.

   2. The three stops live here rather than in aqua.css, so the gate below
      measures the paint the browser actually receives instead of a copy of it
      in another file waiting to drift.
   ------------------------------------------------------------------------- */
export const MONOGRAM_HUE = { min: 202, max: 266 } as const;

/** Top → bottom. Dark enough that the white letter clears 4.5:1 at every stop. */
export const MONOGRAM_RAMP = [
  { s: 44, l: 38 },
  { s: 48, l: 30 },
  { s: 52, l: 24 },
] as const;

/** 17px bold is normal text, so the letter is held to the small-text floor. */
const MONOGRAM_MIN_CONTRAST = 4.5;

function hslToRgb(hue: number, s: number, l: number): [number, number, number] {
  const sat = s / 100;
  const lit = l / 100;
  const chroma = (1 - Math.abs(2 * lit - 1)) * sat;
  const second = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const base = lit - chroma / 2;
  const [r, g, b] =
    hue < 60
      ? [chroma, second, 0]
      : hue < 120
        ? [second, chroma, 0]
        : hue < 180
          ? [0, chroma, second]
          : hue < 240
            ? [0, second, chroma]
            : hue < 300
              ? [second, 0, chroma]
              : [chroma, 0, second];
  return [(r + base) * 255, (g + base) * 255, (b + base) * 255];
}

function luminance([r, g, b]: [number, number, number]): number {
  const channel = (value: number) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Contrast of white against a colour — the letter is always white. */
function contrastOnWhite(rgb: [number, number, number]): number {
  return 1.05 / (luminance(rgb) + 0.05);
}

/**
 * Sweeps the whole clamped band, not just today's nine products, so a product
 * added later cannot ship an unreadable icon: every hue the hash can reach is
 * already measured here.
 */
function assertMonogramContrast(): void {
  let worst = { hue: 0, stop: 0, ratio: Number.POSITIVE_INFINITY };
  for (let hue = MONOGRAM_HUE.min; hue <= MONOGRAM_HUE.max; hue++) {
    MONOGRAM_RAMP.forEach(({ s, l }, stop) => {
      const ratio = contrastOnWhite(hslToRgb(hue, s, l));
      if (ratio < worst.ratio) worst = { hue, stop, ratio };
    });
  }
  if (worst.ratio < MONOGRAM_MIN_CONTRAST) {
    const { s, l } = MONOGRAM_RAMP[worst.stop];
    throw new Error(
      'monogram ramp fails contrast —— build stopped:\n' +
        `  · hsl(${worst.hue} ${s}% ${l}%) is ${worst.ratio.toFixed(2)}:1 against the white letter; ` +
        `the floor is ${MONOGRAM_MIN_CONTRAST}:1`,
    );
  }
}

assertMonogramContrast();

export function monogramHue(name: string): number {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  const span = MONOGRAM_HUE.max - MONOGRAM_HUE.min + 1;
  return MONOGRAM_HUE.min + (hash % span);
}

/** The tile's fill, handed to CSS as a custom property by ProductIcon. */
export function monogramFill(name: string): string {
  const hue = monogramHue(name);
  const [top, mid, bottom] = MONOGRAM_RAMP.map(({ s, l }) => `hsl(${hue} ${s}% ${l}%)`);
  return `linear-gradient(to bottom, ${top} 0%, ${mid} 50%, ${bottom} 100%)`;
}

/** The tile's border: a darker step of the same hue. */
export function monogramEdge(name: string): string {
  return `hsl(${monogramHue(name)} 44% 26%)`;
}

export function monogramLetter(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

export const newestProduct = [...liveProducts].sort((a, b) =>
  a.launched < b.launched ? 1 : -1,
)[0];

export const site = {
  name: 'Coryso Studio',
  legalName: 'Coryso LLC',
  url: 'https://coryso.com',
  founded: '2024',
  street: '30 N Gould St Ste N',
  region: 'WY',
  postal: '82801',
  country: 'US',
  email: 'hi@coryso.com',
} as const;

/**
 * The two site strings that are language rather than fact.
 *
 * The postal address is deliberately not here: a street address is a name, and
 * translating "30 N Gould St Ste N" would print an address that does not exist.
 * It renders identically in every language, which is the correct outcome and
 * not an omission.
 */
const siteText: Record<
  Locale,
  { city: string; positioning: string; orgDescription: string }
> = {
  en: {
    city: 'Sheridan, Wyoming',
    positioning: 'Small software that stays out of the way',
    orgDescription:
      'An independent software studio in Sheridan, Wyoming, building small, careful products.',
  },
  zh: {
    city: '怀俄明州谢里登',
    positioning: '不挡路的小软件',
    orgDescription: '一家位于怀俄明州谢里登的独立软件工作室，做小而用心的产品。',
  },
  ja: {
    city: 'ワイオミング州シェリダン',
    positioning: '邪魔をしない、小さなソフトウェア',
    orgDescription:
      'ワイオミング州シェリダンにある独立系ソフトウェアスタジオ。小さく、丁寧な製品をつくっています。',
  },
  ko: {
    city: '와이오밍주 셰리든',
    positioning: '거슬리지 않는 작은 소프트웨어',
    orgDescription:
      '와이오밍주 셰리든에 있는 독립 소프트웨어 스튜디오. 작고 꼼꼼한 제품을 만듭니다.',
  },
  'zh-hant': {
    city: '懷俄明州謝里登',
    positioning: '不擋路的小軟體',
    orgDescription: '一間位於懷俄明州謝里登的獨立軟體工作室，做小而用心的產品。',
  },
};

/** `site`, with the two localized strings filled in for one language. */
export function siteFor(locale: Locale) {
  return { ...site, ...siteText[locale] };
}
