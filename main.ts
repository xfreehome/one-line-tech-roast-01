// One-Line Tech Roast — make.fun entry
// Bounty: https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54
// Writes the single-line tech roast to /output/entry.txt (UTF-8, 1-160 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My password manager forgot my password, so now I pay a monthly fee to be locked out of my own accounts.";

const MAX_CHARS = 160;

if (ENTRY.length === 0) {
  throw new Error("ENTRY must not be empty");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
