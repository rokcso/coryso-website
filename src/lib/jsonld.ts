/**
 * Structured data.
 *
 * One @graph per page. Every description here is the same `summary` string the
 * page prints, in the same language, so the HTML, the <meta description> and
 * the JSON-LD cannot drift apart (99-design-spec.md G2) — across every language
 * as well as across three files.
 *
 * Locale rules:
 *   · `inLanguage` is stated on every language-bearing node. A crawler that
 *     reaches /zh/products/ from a shared link should not have to infer the
 *     language from the prose.
 *   · `@id` values are per-language, because a Chinese page and an English page
 *     are two documents. Sharing one `@id` would merge them into one entity and
 *     let either language win the description.
 *   · The `name` of a product, its `applicationCategory`, `operatingSystem` and
 *     `url` are not translated: they are schema.org enums and proper names.
 *
 * Nothing is invented: no aggregateRating, no review, no price, no
 * softwareVersion. If a field would have to be guessed, it is omitted.
 */
import { site, liveProductsFor } from './catalog';
import type { Product } from './catalog';
import type { Locale } from '../i18n/config';
import { HTML_LANG } from '../i18n/config';
import { pathFor } from '../i18n/paths';
import { siteFor } from './catalog';
import { voiceFor } from './voice';

const ORG_ID = `${site.url}/#organization`;

/** One `@id` per language: two documents, not one entity described twice. */
function siteId(locale: Locale): string {
  return `${new URL(pathFor(locale, '/'), site.url).toString()}#website`;
}

export function organizationNode(locale: Locale) {
  const local = siteFor(locale);
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/assets/coryso-mark.png`,
      width: 192,
      height: 192,
    },
    /* The organization blurb is language, so it lives with the other localized
       site strings rather than as a branch on the locale here. */
    description: local.orgDescription,
    email: site.email,
    foundingDate: site.founded,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      addressLocality: 'Sheridan',
      addressRegion: site.region,
      postalCode: site.postal,
      addressCountry: site.country,
    },
    sameAs: ['https://rokcso.com', 'https://github.com/rokcso', 'https://x.com/rokcso'],
  };
}

export function websiteNode(locale: Locale) {
  return {
    '@type': 'WebSite',
    '@id': siteId(locale),
    url: new URL(pathFor(locale, '/'), site.url).toString(),
    name: site.name,
    description: voiceFor(locale).slogan,
    publisher: { '@id': ORG_ID },
    inLanguage: HTML_LANG[locale],
  };
}

/** `trail` paths are written in their English form and localized here. */
export function breadcrumbNode(trail: Array<{ name: string; path: string }>, locale: Locale) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(pathFor(locale, crumb.path), site.url).toString(),
    })),
  };
}

/**
 * The product hub lists every live product. Each ListItem points at a real,
 * crawlable page on this domain — never at an external URL, because the point
 * of the list is the set of pages the hub enumerates.
 */
export function itemListNode(locale: Locale) {
  const live = liveProductsFor(locale);
  return {
    '@type': 'ItemList',
    '@id': `${new URL(pathFor(locale, '/products/'), site.url).toString()}#list`,
    name: `${site.name} products`,
    numberOfItems: live.length,
    itemListElement: live.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: new URL(pathFor(locale, `/products/${product.slug}/`), site.url).toString(),
    })),
  };
}

function iconPath(product: Product): string {
  return `/icons/${product.icon!.replace(/\.[^.]+$/, '')}.webp`;
}

export function productNode(product: Product, locale: Locale) {
  const page = new URL(pathFor(locale, `/products/${product.slug}/`), site.url).toString();
  return {
    '@type': 'SoftwareApplication',
    '@id': `${page}#app`,
    name: product.name,
    /** Same string the page prints as its lede, in the page's language. */
    description: product.summary,
    url: page,
    applicationCategory: product.applicationCategory,
    operatingSystem: product.operatingSystem,
    inLanguage: HTML_LANG[locale],
    creator: { '@id': ORG_ID },
    /** The live product itself, kept separate from this page's URL. */
    sameAs: [product.url],
    ...(product.icon ? { image: `${site.url}${iconPath(product)}` } : {}),
  };
}

type Node = Record<string, unknown>;

export function graph(...nodes: Node[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean) as Node[],
  };
}

export { ORG_ID };
