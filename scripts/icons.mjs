/**
 * Asset pipeline. Runs before `astro build`.
 *
 * Fixes three real defects in the previous site (see 30-seo-a11y §0.6):
 *   · attrikit-icon.png is 4000×4000, so a 40px tile decodes 64 MB
 *   · urlxcode-icon.png is 1024×1024 / 754 KB, displayed at 36px
 *   · skillix-icon.png is an ICO file wearing a .png extension
 *
 * Product icons  → public/icons/<base>.webp at 96×96 (2× the 40px tile).
 * SVGs are copied unchanged; they are already resolution independent.
 * Brand assets   → public/assets/, at the sizes the markup advertises.
 */
import { mkdir, readdir, readFile, copyFile, rm } from 'node:fs/promises';
import { join, parse as parsePath } from 'node:path';
import sharp from 'sharp';

const ICON_SRC = 'src/assets/icons';
const ICON_OUT = 'public/icons';
const BRAND_SRC = 'src/assets/brand';
const BRAND_OUT = 'public/assets';
const ICON_SIZE = 96;

const MAGIC = {
  png: '89504e47',
  jpeg: 'ffd8ff',
  webp: '52494646',
  gif: '47494638',
  ico: '00000100',
};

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
      await copyFile(input, join(ICON_OUT, `${name}.svg`));
      report.push(`${file.padEnd(26)} → ${name}.svg   (vector, copied)`);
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

    const image = sharp(input);
    const meta = await image.metadata();
    const out = join(ICON_OUT, `${name}.webp`);
    const info = await image
      .resize(ICON_SIZE, ICON_SIZE, { fit: 'cover', position: 'center' })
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
