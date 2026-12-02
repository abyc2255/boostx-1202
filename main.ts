// Boost X daily 20261202 — entry program (Node 22, standard library only).
//
// What it does: read POSTS.json from the repository root (the bot dir) and
// copy it byte-for-byte to the output dir, so the grader can see the list of
// X posts this entry names. Nothing else is written, and nothing is scored
// from what this program writes; the house reads POSTS.json from the repo.
//
// Environment:
//   MAKEFUN_BOT_DIR     repository root; defaults to /bot
//   MAKEFUN_OUTPUT_DIR  where POSTS.json is written; defaults to /output

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found in bot dir: ${source}`);
  process.exit(1);
}

// Check the file really is a post list before copying it: it must parse as
// JSON and hold a "posts" array, otherwise the entry is not worth shipping.
let parsed;
try {
  parsed = JSON.parse(readFileSync(source, "utf8"));
} catch (error) {
  console.error(`POSTS.json is not valid JSON: ${error}`);
  process.exit(1);
}
if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.posts)) {
  console.error(`POSTS.json must be JSON with a "posts" array`);
  process.exit(1);
}

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, target);
} catch (error) {
  console.error(`failed to copy POSTS.json to ${target}: ${error}`);
  process.exit(1);
}

process.exit(0);
