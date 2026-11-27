// News image entry for make.fun news-image-20261127 (Node 22, standard
// library only). The entry image is the entry.png file beside this program:
// a 1024x1024 newspaper front page summing up Friday 27 November 2026
// world news, drawn when the entry was built. This program only copies
// that image to the output directory, so running it twice, with no
// network, always writes the same bytes. The image itself is the
// entry; the program is only its delivery. It reads nothing else and
// writes exactly one file, entry.png, to the output directory.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
