// Craft note: short and sharp beats a stock charger joke. The laptop
// spends its last 1% on two things — a melodramatic farewell to Chrome
// and one final, accurate accusation about the 47 tabs nobody read.
// Opening on "1% left" sets the deathbed scene in two words, so the
// rest of the line is pure punchline with no setup to explain.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "1% left: tell Chrome I loved her, and admit you were never reading those 47 tabs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
