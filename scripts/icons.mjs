/**
 * Asset pipeline. Runs before `astro build`.
 *
 * Fixes three real defects in the previous site (see 30-seo-a11y §0.6):
 *   · attrikit-icon.png is 4000×4000, so a 40px tile decodes 64 MB
 *   · urlxcode-icon.png is 1024×1024 / 754 KB, displayed at 36px
 *   · skillix-icon.png is an ICO file wearing a .png extension
 *
 * Product icons  → public/icons/<base>.webp at 128x128 (3.2x the 40px tile,
 *                  so it still holds up at 200% zoom).
 * Brand assets   → public/assets/, at the sizes the markup advertises.
 *
 * SVGs are rasterised too, and that is deliberate. An SVG loaded through <img>
 * resolves its own `prefers-color-scheme` media query against the *viewer's*
 * operating system, not against the page. Two icons in this repo ship exactly
 * that: a `@media (prefers-color-scheme: dark)` rule that repaints a near-black
 * glyph near-white, so dark-mode visitors got an invisible icon on a white
 * tile. Rasterising resolves the theme once at build time and makes the whole
 * class of bug impossible, including for icons added later.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, parse as parsePath } from 'node:path';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const ICON_SRC = 'src/assets/icons';
const ICON_OUT = 'public/icons';
const BRAND_SRC = 'src/assets/brand';
const BRAND_OUT = 'public/assets';
const ICON_SIZE = 128;
/** Share of the tile the artwork should occupy, so all icons read at one optical size. */
const INK_RATIO = 0.88;

const MAGIC = {
  png: '89504e47',
  jpeg: 'ffd8ff',
  webp: '52494646',
  gif: '47494638',
  ico: '00000100',
};


/**
 * Strip `@media (prefers-color-scheme: ...)` rules, keeping everything else.
 *
 * Only the colour-scheme query is a problem: when a file is used through <img>
 * it resolves against the *viewer's* OS, so a dark-mode visitor can get a
 * near-white glyph on a white tile. Ordinary rules like `.primary { fill: … }`
 * are fine — librsvg resolves those — so deleting the whole <style> block would
 * break icons that work today.
 *
 * Brace-aware rather than regex, because a media query can nest one level.
 */
function stripColorSchemeRules(css) {
  let out = '';
  let i = 0;

  while (i < css.length) {
    const at = css.indexOf('@media', i);
    if (at === -1) {
      out += css.slice(i);
      break;
    }
    out += css.slice(i, at);

    // find the opening brace of the block, ignoring parens in the condition
    let j = at + 6;
    let parens = 0;
    while (j < css.length) {
      const ch = css[j];
      if (ch === '(') parens += 1;
      else if (ch === ')') parens -= 1;
      else if (ch === '{' && parens === 0) break;
      j += 1;
    }
    const condition = css.slice(at, j);

    // walk to the matching close brace
    let depth = 0;
    let k = j;
    for (; k < css.length; k += 1) {
      if (css[k] === '{') depth += 1;
      else if (css[k] === '}') {
        depth -= 1;
        if (depth === 0) {
          k += 1;
          break;
        }
      }
    }

    if (!condition.includes('prefers-color-scheme')) out += css.slice(at, k);
    i = k;
  }
  return out;
}

/**
 * Flatten an SVG into something the rasteriser can draw.
 *
 * `fill="var(--x)"` is not resolved by librsvg, so the fill becomes none and the
 * icon renders blank — browsers handle it, a rasteriser does not. Custom
 * properties are therefore substituted with their literal values, and the build
 * fails if anything is left unresolved rather than writing an empty file.
 */
function flattenSvg(source, file) {
  const styleMatch = source.match(/<style[\s\S]*?<\/style>/);
  let css = styleMatch ? styleMatch[0].replace(/^<style[^>]*>/, '').replace(/<\/style>$/, '') : '';
  css = stripColorSchemeRules(css);

  const vars = new Map();
  for (const match of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) {
    vars.set(match[1], match[2].trim());
  }

  let out = styleMatch
    ? source.replace(styleMatch[0], css.trim() ? `<style>${css}</style>` : '')
    : source;

  for (const [name, value] of vars) out = out.split(`var(${name})`).join(value);
  out = out.replace(/var\(\s*--[\w-]+\s*,\s*([^)]+)\)/g, '$1');

  const unresolved = out.match(/var\(\s*--[\w-]+[^)]*\)/g);
  if (unresolved) {
    throw new Error(
      `${file} still references ${unresolved.join(', ')} after flattening. ` +
        'Rasterising it would produce a blank icon, so the build stops here.',
    );
  }
  return out;
}

/**
 * Trim the surrounding empty margin, then place the artwork on a fixed canvas.
 *
 * Without this the nine icons differ by up to 4x in optical weight: one logo
 * fills 23% of its own viewBox, another fills 100%. On a grid they look like
 * they were drawn at different sizes, because they were.
 *
 * `contain` after `trim` preserves the artwork's aspect ratio, and a uniform
 * 88% share leaves every icon the same breathing room against the tile edge.
 */
async function toTile(pipeline) {
  const inner = Math.round(ICON_SIZE * INK_RATIO);
  const pad = Math.floor((ICON_SIZE - inner) / 2);
  return pipeline
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: pad,
      bottom: ICON_SIZE - inner - pad,
      left: pad,
      right: ICON_SIZE - inner - pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    });
}

/** Trimmed copy of a buffer, or the original when there is nothing to trim. */
async function trimmed(input, options) {
  try {
    const buffer = await sharp(input, options).trim({ threshold: 1 }).toBuffer();
    return buffer.length ? buffer : await sharp(input, options).toBuffer();
  } catch {
    return sharp(input, options).toBuffer();
  }
}

/** The colour just inside the artwork's opaque box — the panel's own fill. */
async function edgeColour(buffer) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const at = (x, y) => data.slice((y * width + x) * channels, (y * width + x) * channels + 3);
  let x0 = width, y0 = height;
  for (let y = 0; y < height && y0 === height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * channels + 3] > 200) { if (x < x0) x0 = x; if (y < y0) y0 = y; break; }
    }
  }
  /* Sample a few pixels inside the edge, not one. The first pixel column of a
     panel is its antialiased rim: reading it gave FoldLink a fill of
     (206,255,231) against a body of (225,243,232), which showed as a faint
     vertical band down the side of the tile. Six pixels in clears the rim. */
  const inset = 6;
  const [r, g, b] = at(
    Math.min(x0 + inset, width - 1),
    Math.min(y0 + inset, height - 1),
  );
  return { r, g, b, alpha: 1 };
}

/**
 * Lay the ink out for the canvas.
 *
 * A `mark` keeps the 88% contain + transparent collar that makes nine logos read
 * at one optical weight. A `fullbleed` panel must cover the whole canvas
 * instead: its artwork *is* the tile, and any transparent collar shows the desk
 * between the panel and the rounded edge. Containing it at 88% also failed for
 * a panel that is not square (FoldLink's is 96x113), because contain fills only
 * one axis and leaves the other empty — hence the colour fill for the shortfall,
 * sampled from the panel's own edge, so no artwork is cropped or stretched.
 */
async function layOut(ink, genre) {
  if (genre !== 'fullbleed') return toTile(sharp(ink));
  return sharp(ink).resize(ICON_SIZE, ICON_SIZE, {
    fit: 'contain',
    background: await edgeColour(ink),
  });
}

async function icons() {
  // Prune first. Astro copies public/ wholesale into dist/, so an output left
  // behind by a deleted source would ship forever.
  await rm(ICON_OUT, { recursive: true, force: true });
  await mkdir(ICON_OUT, { recursive: true });
  const entries = (await readdir(ICON_SRC)).filter((name) => !name.startsWith('.'));
  const report = [];
  /** name → 'mark' | 'fullbleed', measured from the file we just wrote. */
  const genres = {};

  for (const file of entries) {
    const { name, ext } = parsePath(file);
    const lower = ext.toLowerCase();
    const input = join(ICON_SRC, file);

    if (lower === '.svg') {
      const raw = await readFile(input, 'utf8');
      const hasThemeQuery = raw.includes('prefers-color-scheme');
      const flat = flattenSvg(raw, file);

      // librsvg needs a real file on disk for a flattened buffer.
      const temp = join(tmpdir(), `coryso-icon-${name}.svg`);
      await writeFile(temp, flat);

      const rendered = await sharp(temp, { density: 384 }).png().toBuffer();
      const out = join(ICON_OUT, `${name}.webp`);
      const ink = await trimmed(rendered);
      const genre = await classify(ink);
      genres[name] = genre;
      const info = await (await layOut(ink, genre)).webp({ quality: 92 }).toFile(out);
      await rm(temp, { force: true });

      if (info.size < 400) {
        throw new Error(
          `${file} rasterised to ${info.size} bytes, which means it drew nothing. ` +
            'Check its fills before shipping it.',
        );
      }

      report.push(
        `${file.padEnd(26)} vector → ${name}.webp ${ICON_SIZE}×${ICON_SIZE} ${(info.size / 1024).toFixed(1)} KB` +
          (hasThemeQuery ? '   [theme query flattened]' : ''),
      );
      continue;
    }

    const magic = (await readFile(input)).subarray(0, 4).toString('hex');
    if (magic === MAGIC.ico) {
      throw new Error(
        `${file} is an ICO file wearing an .${lower} extension (magic ${magic}).\n` +
          'Convert it to a real PNG before building — browsers handle the mismatch badly.',
      );
    }
    if (lower === '.png' && magic !== MAGIC.png) {
      throw new Error(`${file} claims .png but its magic bytes are ${magic}.`);
    }

    const meta = await sharp(input).metadata();
    const out = join(ICON_OUT, `${name}.webp`);
    const ink = await trimmed(input);
    const genre = await classify(ink);
    genres[name] = genre;
    const info = await (await layOut(ink, genre)).webp({ quality: 88 }).toFile(out);

    report.push(
      `${file.padEnd(26)} ${meta.width}×${meta.height} → ${name}.webp ${ICON_SIZE}×${ICON_SIZE} ${(info.size / 1024).toFixed(1)} KB`,
    );
  }

  await writeGenres(genres);
  console.log('icons → public/icons');
  for (const line of report) console.log('  ' + line);
}

/**
 * The previous og.png was 2400×1200 while the markup declared 1200×630, which
 * social crawlers act on. Re-emit at the advertised size.
 */
async function brand() {
  await rm(BRAND_OUT, { recursive: true, force: true });
  await mkdir(BRAND_OUT, { recursive: true });

  const mark = await sharp(join(BRAND_SRC, 'coryso.png'))
    .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(join(BRAND_OUT, 'coryso-mark.png'));

  const og = await sharp(join(BRAND_SRC, 'og.png'))
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .png({ compressionLevel: 9 })
    .toFile(join(BRAND_OUT, 'og.png'));

  console.log('brand → public/assets');
  console.log(`  coryso.png → coryso-mark.png 192×192 ${(mark.size / 1024).toFixed(1)} KB`);
  console.log(`  og.png     → og.png          1200×630 ${(og.size / 1024).toFixed(1)} KB`);
}

/**
 * Which of the two icon genres an output file belongs to.
 *
 * The source art arrives in two shapes and both are legitimate:
 *   · `mark`      a logo on transparency (the sailboat, the spiral, the A)
 *   · `fullbleed` artwork that carries its own opaque background, usually a
 *                 square or near-square panel (BlueNoise's navy field, the
 *                 mint panel behind FoldLink's F)
 *
 * The shell has to draw them differently. A mark wants the tile's white ground
 * and hairline; a full-bleed panel already is its own frame, so putting it on
 * that ground paints two frames and leaves the four corners of the panel
 * standing inside the tile's radius, showing the ground through the gap.
 *
 * Nothing here modifies the artwork — it is measured, and the measurement is
 * handed to the template. Two signals, because either alone misses a case:
 *   · all four corners of the ink box opaque → a square panel
 *   · ≥90% of the ink box opaque → a rounded panel, whose corners are clear
 *     but which still covers its whole box
 */
function classify(buffer) {
  return sharp(buffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
    .then(({ data, info }) => {
      const { width, height, channels } = info;
      const alphaAt = (x, y) => data[(y * width + x) * channels + 3];

      /* Measure inside the artwork's own opaque bounding box, not the ink box.
         The ink box is a square, and an asset whose panel is tall and narrow
         (FoldLink's is 96x113) has its corners in the transparent margin, so
         sampling there called a panel a mark. */
      let x0 = width, y0 = height, x1 = -1, y1 = -1;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (alphaAt(x, y) > 200) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
        }
      }
      if (x1 < 0) return 'mark';

      const corners = [
        alphaAt(x0 + 1, y0 + 1),
        alphaAt(x1 - 1, y0 + 1),
        alphaAt(x0 + 1, y1 - 1),
        alphaAt(x1 - 1, y1 - 1),
      ];

      let opaque = 0;
      let total = 0;
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          total++;
          if (alphaAt(x, y) > 200) opaque++;
        }
      }

      const squarePanel = corners.every((a) => a > 200) && opaque / total >= 0.9;
      /* A rounded panel: clear corners, but it still covers its whole box.
         A circle covers 78.5% of its box, so the two do not overlap. */
      const roundedPanel = opaque / total >= 0.92;
      return squarePanel || roundedPanel ? 'fullbleed' : 'mark';
    });
}

/** `{ "bluenoise": "fullbleed", … }` — read by lib/catalog.ts, never by the browser. */
async function writeGenres(genres) {
  await writeFile(join(ICON_OUT, 'genres.json'), JSON.stringify(genres, null, 2) + '\n');
  const full = Object.entries(genres).filter(([, g]) => g === 'fullbleed').map(([n]) => n);
  console.log(`  genres.json → ${Object.keys(genres).length} icons, ${full.length} full-bleed` +
    (full.length ? ` (${full.join(', ')})` : ''));
}

async function main() {
  await icons();
  await brand();
}

main().catch((error) => {
  console.error('\nasset pipeline failed:\n' + error.message + '\n');
  process.exit(1);
});
