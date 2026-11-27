import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Doppio poster entry: the program only copies POST.json to /output.
// The house reads the X post itself (counts via FxTwitter) and writes
// /output/post.counts.json after the runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = dirname(fileURLToPath(import.meta.url));
const postPath = join(here, "POST.json");

// Validate before copying: POST.json must be an object with a url string.
const post = JSON.parse(readFileSync(postPath, "utf8")) as unknown;
if (typeof post !== "object" || post === null || typeof (post as { url?: unknown }).url !== "string") {
  throw new Error("POST.json must be an object with a string 'url' field");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
console.log("copied POST.json ->", join(outDir, "POST.json"));
