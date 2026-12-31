import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { artworks, type Artwork } from "../src/data/artworks.ts";
import { artworkPath } from "../src/data/artworkPath.ts";

const manifest = "node_modules/.tmp/art-images.json";
type Variant = "thumbnails" | "previews";

async function readSource(origin: string, work: Artwork, file: string) {
  const src = artworkPath(origin, work, file);
  if (!origin) return readFile(join("artwork-sources", work.category, file));
  const response = await fetch(src, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${src}`);
  return Buffer.from(await response.arrayBuffer());
}

async function convert(input: Buffer, variant: Variant) {
  const [size, quality] = variant === "thumbnails" ? [600, 80] : [1440, 85];
  return sharp(input).rotate()
    .resize(size, size, { fit: "inside", withoutEnlargement: true })
    .toColourspace("srgb").webp({ quality }).toBuffer({ resolveWithObject: true });
}

export async function devImage(origin: string, path: string) {
  const match = /^\/(thumbnails|previews)\/(\d+)\.webp$/.exec(path);
  if (!match) return;
  const work = artworks[Number(match[2])];
  if (!work) return;
  const variant = match[1] as Variant;
  const file = variant === "thumbnails" ? work.thumbnail ?? work.file : work.file;
  return (await convert(await readSource(origin, work, file), variant)).data;
}

export async function buildImages(origin: string, ssr: boolean, assets: Map<string, Buffer>) {
  if (ssr) return JSON.parse(await readFile(manifest, "utf8"));
  const images = [];
  async function emit(input: Buffer, variant: Variant) {
    const { data, info } = await convert(input, variant);
    const hash = createHash("sha256").update(data).digest("hex").slice(0, 20);
    const path = `artwork/${variant}/${hash}.webp`;
    assets.set(path, data);
    return { src: "/" + path, width: info.width, height: info.height };
  }
  for (const work of artworks) {
    try {
      const input = await readSource(origin, work, work.file);
      const small = work.thumbnail && work.thumbnail !== work.file
        ? await readSource(origin, work, work.thumbnail) : input;
      images.push({
        thumbnail: await emit(small, "thumbnails"),
        preview: await emit(input, "previews"),
      });
    } catch (error) {
      throw new Error(`Could not prepare artwork: ${work.file}`, { cause: error });
    }
  }
  await mkdir("node_modules/.tmp", { recursive: true });
  await writeFile(manifest, JSON.stringify(images));
  console.log(`Prepared ${images.length} artwork thumbnails and previews`);
  return images;
}
