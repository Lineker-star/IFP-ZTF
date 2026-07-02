// One-off build tool: compress the raw photos in /source-images (never
// served, kept out of public/ so the ~100MB of originals doesn't get
// copied into the static export) into public/images. Next's static
// export runs with images.unoptimized = true (no on-the-fly resizing is
// possible on Hostinger), so images must be pre-compressed before
// next/image references them. Re-run with `node scripts/optimize-images.mjs`
// whenever new raw photos are dropped into /source-images.

import sharp from "sharp";
import { readdirSync, mkdirSync, statSync } from "fs";
import { join, extname, basename } from "path";

const SRC_DIR = join(process.cwd(), "source-images");
const OUT_DIR = join(process.cwd(), "public", "images");

mkdirSync(OUT_DIR, { recursive: true });

const PHOTO_MAX_WIDTH = 1920;
const PHOTO_QUALITY = 76;

const SEAL_FILES = new Set(["logo.png", "favicon.png", "Ministry.png"]);

async function run() {
  const entries = readdirSync(SRC_DIR).filter((f) => statSync(join(SRC_DIR, f)).isFile());

  for (const file of entries) {
    const ext = extname(file).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;

    const name = basename(file, ext);
    const input = join(SRC_DIR, file);

    if (SEAL_FILES.has(file)) {
      // Logos/seals: keep PNG (transparency-safe), just cap dimensions and recompress.
      const outPath = join(OUT_DIR, `${name}.png`);
      await sharp(input)
        .resize({ width: 800, withoutEnlargement: true })
        .png({ quality: 85, compressionLevel: 9 })
        .toFile(outPath);
      console.log(`seal  -> ${outPath}`);
      continue;
    }

    const outPath = join(OUT_DIR, `${name}.jpg`);
    await sharp(input)
      .rotate() // respect EXIF orientation
      .resize({ width: PHOTO_MAX_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: PHOTO_QUALITY, mozjpeg: true })
      .toFile(outPath);
    console.log(`photo -> ${outPath}`);
  }
}

run().then(() => console.log("Done.")).catch((err) => {
  console.error(err);
  process.exit(1);
});
