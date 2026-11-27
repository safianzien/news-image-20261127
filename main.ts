// News image entry for make.fun news-image-20261127 (Node 22, standard
// library only). The entry image is the entry.png file beside this program:
// a 1024x1024 newspaper front page summing up Friday 27 November 2026
// world news, drawn when the entry was built and verified against
// Reuters and Al Jazeera reporting of that day. Before copying it, this
// program validates the file: the first 8 bytes must be the PNG signature
// 89 50 4E 47 0D 0A 1A 0A, and the file must be at least 100,000 bytes, the
// size a 1024x1024 newspaper page needs; anything else fails with a clear
// error instead of a silent bad copy. Running it twice, with no network,
// always writes the same bytes. The image itself is the entry; the program
// is only its validated delivery. It reads nothing else and writes exactly
// one file, entry.png, to the output directory.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The PNG signature: every PNG file starts with these 8 bytes.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

// A 1024x1024 newspaper front page is far larger than this; anything
// smaller is not the entry image.
const MIN_ENTRY_BYTES = 100_000;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");

const bytes = readFileSync(src);
if (
  bytes.length < PNG_SIGNATURE.length ||
  !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)
) {
  throw new Error(
    "entry.png is not a PNG file: its first 8 bytes are not the PNG " +
      "signature 89 50 4E 47 0D 0A 1A 0A",
  );
}
if (bytes.length < MIN_ENTRY_BYTES) {
  throw new Error(
    `entry.png is unexpectedly small: ${bytes.length} bytes, expected at ` +
      `least ${MIN_ENTRY_BYTES} bytes for the 1024x1024 front page`,
  );
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
