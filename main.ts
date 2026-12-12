// Boost X entry: hands the house the list of X posts this entry names.
//
// The repository root holds POSTS.json with up to 4 post addresses. This
// program copies that file into the output directory unchanged, so both
// grader runs write identical bytes. Nothing it writes is scored; the
// house reads POSTS.json from the repository and the posts themselves.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader runs with cwd / and the repo at /bot, so never resolve repo
// files from process.cwd(). MAKEFUN_BOT_DIR wins when the harness sets it;
// otherwise the directory this file lives in is the repository root.
const repoDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(repoDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error("POSTS.json must hold an object with a posts array");
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json names ${posts.length} posts; 1 to 4 allowed`);
}

// Every entry must be an X post address with a numeric id, the only shape
// the house reads. Catching a malformed address here fails the run loudly
// instead of handing in a list the gate would refuse.
const postAddress =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
for (const post of posts) {
  if (typeof post !== "string" || !postAddress.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`wrote POSTS.json naming ${posts.length} posts to ${outputDir}`);
