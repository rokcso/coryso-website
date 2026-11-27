/**
 * A short, stable hash of the text a translation is a translation *of*.
 *
 * Why this exists: every gate in `catalog.ts` checks structure — that a record
 * exists, that the feature counts match, that two records do not share a
 * sentence. None of them notices when the English is rewritten and the four
 * translations are left behind, because nothing structural changed. That is the
 * one way a bilingual site goes quietly wrong, and it is the ordinary case: a
 * copy edit is three words.
 *
 * So each translated record carries a fingerprint of the English it was made
 * from, and the build compares. The pair is deliberately narrow — only the
 * fields a translator actually rewrites — so renaming a URL, adding an icon or
 * moving a launch month does not invalidate five translations.
 *
 * FNV-1a, 32 bits, hex. Not a security hash: this is change detection over text
 * we authors wrote, where a collision would have to happen on purpose between
 * two versions of one string. 8 hex characters is plenty for that and keeps the
 * stamp file readable.
 */

/** Field order is part of the contract: reordering changes every fingerprint. */
export type ProductProse = {
  tagline: string;
  summary: string;
  features: string[];
  metaTitle: string;
  cta: string;
};

export type GraveProse = {
  what: string;
  epitaph: string;
};

export function shortHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    // FNV prime, applied with shifts to stay inside 32 bits.
    hash = (hash + (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24)) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

/**
 * SEAL joins the fields so that `["ab", "c"]` and `["a", "bc"]` cannot hash the
 * same. A character no product string contains keeps the join unambiguous.
 */
const SEAL = '\u001f';

export function productFingerprint(value: ProductProse): string {
  return shortHash(
    [value.tagline, value.summary, ...value.features, value.metaTitle, value.cta].join(SEAL),
  );
}

export function graveFingerprint(value: GraveProse): string {
  return shortHash([value.what, value.epitaph].join(SEAL));
}
