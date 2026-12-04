// Downloads the current phundid.com images (hosted in HighLevel's media library)
// into public/media so the site serves its own copies. Runs before dev/build and
// skips any file already present. Replace files in public/media with the
// originals from the media handoff whenever they arrive (keep the same names).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CDN = "https://assets.cdn.filesafe.space/L4SqABQudBqTuwWqVVwl/media/";
const FILES = {
  "logo.png": "69335bb237a6f3a1e56a4fcb.png",
  "logo-footer.png": "6939c1f3eac0a87638d476ab.png",
  "hero.jpg": "6937261f4b202f5362c8b03e.jpg",
  "og-image.jpg": "69370a970f6c8c3564447742.jpg",
  "wave-bottom.png": "6938b1cc103818105d5ec0a2.png",
  "wave-top.png": "6938b1c5e03e9d64378b62a3.png",
};

const dir = join(process.cwd(), "public", "media");
mkdirSync(dir, { recursive: true });

for (const [name, remote] of Object.entries(FILES)) {
  const dest = join(dir, name);
  if (existsSync(dest)) continue;
  try {
    const res = await fetch(CDN + remote);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`fetch-media: saved ${name}`);
  } catch (err) {
    console.warn(`fetch-media: could not download ${name} (${err.message}); add it to public/media by hand`);
  }
}
