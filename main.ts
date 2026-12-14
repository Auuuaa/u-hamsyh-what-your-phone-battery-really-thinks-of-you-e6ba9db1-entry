// A battery at three percent, delivering its final performance review.
// The verdict is one line: the charge was spent on sushi reviews
// while a landlord's third text went unanswered.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verdict =
  "Three percent left: you spent me watching gas-station sushi reviews and ignoring your landlord's third text.";

const wordCount = verdict.trim().split(/\s+/).length;
if (verdict.length < 1 || verdict.length > 200) {
  throw new Error(`entry length ${verdict.length} is outside the 1-200 gate`);
}
if (wordCount > 25) {
  throw new Error(`entry has ${wordCount} words, over the 25-word limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), verdict + "\n", "utf8");
