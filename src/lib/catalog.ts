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

/** Icons are normalised to 96px by scripts/icons.mjs before the build. */
export function iconSrc(product: Product): string | null {
  if (!product.icon) return null;
  const ext = product.icon.split('.').pop()!.toLowerCase();
  const base = product.icon.replace(/\.[^.]+$/, '');
  return ext === 'svg' ? `/icons/${base}.svg` : `/icons/${base}.webp`;
}

/** Deterministic hue for the monogram fallback: no asset, no emoji, no drift. */
export function monogramHue(name: string): number {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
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
