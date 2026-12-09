// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// The entry is the posts themselves: up to 4 posts of our own on X, all from one
// public account (@LvDanTmd), each quoting a different @makefunai post from the
// pool, each in words of its own carrying make.fun or @makefunai and our play code.
// This program only copies POSTS.json from the repository root to /output/POSTS.json
// and exits 0. The house reads POSTS.json from the repository and the posts'
// reposts, quotes and likes from X. Nothing this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
