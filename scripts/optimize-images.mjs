/**
 * Responsive images for the static export: every raster image in public/images is converted to WebP in the widths of
 * next.config's `images.deviceSizes` + `images.imageSizes` → public/_img/<path>-<width>.webp (git-ignored). The custom
 * image loader (src/lib/image-loader.ts) points next/image's srcset at these files. Runs in predev / prebuild; files that
 * are newer than their source are skipped, so only new or changed photos are processed.
 */
import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { IMAGE_WIDTHS } from "../image-widths.mjs";

const SRC = "public/images";
const OUT = "public/_img";
const RASTER = /\.(jpe?g|png|webp)$/i;
const QUALITY = 78;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (RASTER.test(entry.name)) yield p;
  }
}

const isFresh = async (out, srcTime) => {
  try {
    return (await stat(out)).mtimeMs >= srcTime;
  } catch {
    return false;
  }
};

let made = 0;
let files = 0;
for await (const file of walk(SRC)) {
  files++;
  const srcTime = (await stat(file)).mtimeMs;
  const rel = path.relative(SRC, file).replace(RASTER, "");
  const meta = await sharp(file).metadata();
  for (const w of IMAGE_WIDTHS) {
    const out = path.join(OUT, `${rel}-${w}.webp`);
    if (await isFresh(out, srcTime)) continue;
    await mkdir(path.dirname(out), { recursive: true });
    // never upscale: a width above the original gets the original size under that name
    await sharp(file)
      .resize({ width: Math.min(w, meta.width ?? w), withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);
    made++;
  }
}
console.log(`optimize-images: ${files} images, ${made} variants written`);
