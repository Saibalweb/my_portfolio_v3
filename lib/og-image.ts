import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const cache = new Map<string, Promise<string | undefined>>();

async function buildBackground(src: string) {
  if (/^https?:\/\//.test(src)) return src;

  try {
    const file = await readFile(path.join(process.cwd(), "public", src.replace(/^\/+/, "")));
    const buffer = await sharp(file)
      .resize(1200, 630, { fit: "cover", position: "centre" })
      .blur(7)
      .modulate({ brightness: 0.65, saturation: 0.9 })
      .flatten({ background: "#0f131c" })
      .jpeg({ quality: 80 })
      .toBuffer();

    return `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch (error) {
    console.error("Failed to build OG background", src, error);
    return undefined;
  }
}

export function getOgBackground(src?: string) {
  if (!src) return Promise.resolve(undefined);

  const cached = cache.get(src);
  if (cached) return cached;

  const promise = buildBackground(src);
  cache.set(src, promise);
  return promise;
}
