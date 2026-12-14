// Final review from a phone battery clinging to its last sliver.
// It remembers exactly where every milliamp went, and who got ignored.

import { mkdirSync as ensureFolder, writeFileSync as saveText } from "node:fs";
import { join as pathJoin } from "node:path";

const opening = "Three percent left:";
const middle = "you spent me watching gas-station sushi reviews";
const ending = "and ignoring your landlord's third text.";
const line = [opening, middle, ending].join(" ");

const words = line.trim().split(/\s+/);
const tooShort = line.length < 1;
const tooLong = line.length > 200;
const tooWordy = words.length > 25;

if (tooShort || tooLong) {
  throw new Error("length gate failed: " + String(line.length));
}
if (tooWordy) {
  throw new Error("word gate failed: " + String(words.length));
}

const targetFolder = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
ensureFolder(targetFolder, { recursive: true });
saveText(pathJoin(targetFolder, "entry.txt"), line.concat("\n"), "utf8");
