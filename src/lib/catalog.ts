/**
 * Single source of truth for products and graves.
 *
 * Every rule here is a build-time assertion, not a convention. If the data
 * drifts, `astro build` fails — which is the entire point (see 99 §4 G2).
 */
import { z } from 'zod';
import productsRaw from '../data/products.json';
import graveyardRaw from '../data/graveyard.json';

const ProductSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase kebab-case'),
  name: z.string().min(1).max(80),
  tagline: z.string().min(20).max(60),
  /** Feeds the visible summary, <meta description>, and JSON-LD description. */
  summary: z.string().min(120).max(155),
  features: z.array(z.string().min(30)).min(3).max(5),
  metaTitle: z.string().min(20).max(60),
  kind: z.enum(['extension', 'webapp', 'raycast', 'theme', 'selfhosted']),
  status: z.enum(['live', 'beta', 'retired']),
  applicationCategory: z.string().min(1),
  operatingSystem: z.string().min(1),
  url: z.string().url(),
  cta: z.string().min(8).max(28),
  /** null means: no icon asset exists, render the monogram tile instead. */
  icon: z.string().nullable(),
  launched: z.string().regex(/^\d{4}-\d{2}$/),
});

const GraveSchema = z.object({
  name: z.string().min(1),
  what: z.string().min(10),
  epitaph: z.string().min(5),
  archive: z.string().url().optional(),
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

export type Product = z.infer<typeof ProductSchema>;
export type Grave = z.infer<typeof GraveSchema>;

export const products: Product[] = parse(ProductsSchema, productsRaw.products, 'products.json');
export const graves: Grave[] = parse(GravesSchema, graveyardRaw.graves, 'graveyard.json');

export const liveProducts = products.filter((p) => p.status === 'live');

/** Every icon is rasterised to 128px WebP by scripts/icons.mjs before the build. */
export function iconSrc(product: Product): string | null {
  if (!product.icon) return null;
  const base = product.icon.replace(/\.[^.]+$/, '');
  return `/icons/${base}.webp`;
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
  city: 'Sheridan, Wyoming',
  street: '30 N Gould St Ste N',
  region: 'WY',
  postal: '82801',
  country: 'US',
  email: 'hi@coryso.com',
  /** Brand line. Visible copy only — never a meta description. */
  slogan: 'Code with care, build with delight.',
  /** Descriptive one-liner. Used in <title> and meta, never as brand voice. */
  positioning: 'Small software that stays out of the way',
} as const;
