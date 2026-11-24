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
    return buffer.length ? sharp(buffer) : sharp(input, options);
  } catch {
    return sharp(input, options);
  }
}

async function icons() {
  // Prune first. Astro copies public/ wholesale into dist/, so an output left
  // behind by a deleted source would ship forever.
  await rm(ICON_OUT, { recursive: true, force: true });
  await mkdir(ICON_OUT, { recursive: true });
  const entries = (await readdir(ICON_SRC)).filter((name) => !name.startsWith('.'));
  const report = [];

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
      const info = await (await toTile(await trimmed(rendered)))
        .webp({ quality: 92 })
        .toFile(join(ICON_OUT, `${name}.webp`));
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
    const info = await (await toTile(await trimmed(input)))
      .webp({ quality: 88 })
      .toFile(out);

    report.push(
      `${file.padEnd(26)} ${meta.width}×${meta.height} → ${name}.webp ${ICON_SIZE}×${ICON_SIZE} ${(info.size / 1024).toFixed(1)} KB`,
    );
  }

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

async function main() {
  await icons();
  await brand();
}

main().catch((error) => {
  console.error('\nasset pipeline failed:\n' + error.message + '\n');
  process.exit(1);
});
