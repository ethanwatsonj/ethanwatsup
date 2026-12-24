import { open } from "node:fs/promises";
import { join } from "node:path";

const FALLBACK = { width: 3840, height: 2160 };

/**
 * Reads a PNG or JPEG's pixel size from public/, so MDX files don't have to
 * list a width and height for every image. Goes by the file's contents, because
 * some files here are PNGs named .jpeg. The browser corrects the shape once the
 * image loads, so an unreadable file only costs a small layout shift.
 */
export async function imageSize(src: string) {
  "use cache";

  try {
    const file = await open(
      /* turbopackIgnore: true */ join(process.cwd(), "public", src),
      "r",
    );
    const bytes = Buffer.alloc(512 * 1024);
    const { bytesRead } = await file.read(bytes, 0, bytes.length, 0);
    await file.close();

    if (bytes.toString("latin1", 1, 4) === "PNG") {
      return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
    }

    if (bytes.readUInt16BE(0) === 0xffd8) {
      let at = 2;
      while (at + 9 < bytesRead) {
        const marker = bytes[at + 1];
        const isSize =
          marker >= 0xc0 &&
          marker <= 0xcf &&
          marker !== 0xc4 &&
          marker !== 0xc8 &&
          marker !== 0xcc;
        if (isSize) {
          return {
            width: bytes.readUInt16BE(at + 7),
            height: bytes.readUInt16BE(at + 5),
          };
        }
        at += 2 + bytes.readUInt16BE(at + 2);
      }
    }
  } catch {
    // Missing file: fall through.
  }
  return FALLBACK;
}
