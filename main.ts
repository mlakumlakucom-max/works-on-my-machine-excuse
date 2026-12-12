import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "It works on my machine, where TZ=Asia/Jakarta and demo@demo is cached forever; production ran UTC, met its first real user at 03:07, and filed for divorce in front of my boss.";

if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`Invalid entry length: ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("Entry must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`${text.length} characters`);
console.log(text);
