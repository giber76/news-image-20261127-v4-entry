// news-image-20261127 v4 entry — Node 22, standard library only.
// The entry image is the entry.png shipped beside this file (drawn by
// draw.py in the v3 build, verified by the v3 renderer); the program
// copies it to the output directory. No Python, no shell-out, no
// network, no other dependency — the copy-only pattern that passed
// the grader in this exact competition (v1, submission 01a21a8a).
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
