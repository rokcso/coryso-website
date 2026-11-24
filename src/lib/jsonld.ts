/**
 * Structured data.
 *
 * One @graph per page. Every description here is the same `summary` string the
 * page prints, so the HTML, the <meta description> and the JSON-LD cannot drift
 * apart (99-design-spec.md G2).
 *
 * Nothing is invented: no aggregateRating, no review, no price, no
 * softwareVersion. If a field would have to be guessed, it is omitted.
 */
import { site, products, liveProducts } from './catalog';
import type { Product } from './catalog';

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export function organizationNode() {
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
    description: `An independent software studio in ${site.city}, building small, careful products.`,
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

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: site.url,
    name: site.name,
    description: site.slogan,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

export function breadcrumbNode(trail: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, site.url).toString(),
    })),
  };
}

/**
 * The product hub lists every live product. Each ListItem points at a real,
 * crawlable page — never at an external URL, because the point of the list is
 * the set of pages on this domain.
 */
export function itemListNode() {
  return {
    '@type': 'ItemList',
    '@id': `${site.url}/products/#list`,
    name: `${site.name} products`,
    numberOfItems: liveProducts.length,
    itemListElement: liveProducts.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: new URL(`/products/${product.slug}/`, site.url).toString(),
    })),
  };
}

export function productNode(product: Product) {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${new URL(`/products/${product.slug}/`, site.url).toString()}#app`,
    name: product.name,
    /** Same string the page prints as its lede. */
    description: product.summary,
    url: new URL(`/products/${product.slug}/`, site.url).toString(),
    applicationCategory: product.applicationCategory,
    operatingSystem: product.operatingSystem,
    creator: { '@id': ORG_ID },
    /** The live product itself, kept separate from this page's URL. */
    sameAs: [product.url],
    ...(product.icon
      ? { image: `${site.url}${iconPath(product)}` }
      : {}),
  };
}

function iconPath(product: Product): string {
  const ext = product.icon!.split('.').pop()!.toLowerCase();
  const base = product.icon!.replace(/\.[^.]+$/, '');
  return ext === 'svg' ? `/icons/${base}.svg` : `/icons/${base}.webp`;
}

type Node = Record<string, unknown>;

export function graph(...nodes: Node[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean) as Node[],
  };
}

export { ORG_ID, SITE_ID, products };
