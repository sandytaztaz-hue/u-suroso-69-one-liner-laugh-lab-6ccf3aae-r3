import * as fs from "node:fs";
import * as path from "node:path";

// One-Liner Laugh Lab (round 3): a single short funny line, at most 200 chars.
// Concrete scene + real number + punchline last, no generic filler.
const ENTRY =
  "My smart fridge ordered 48 litres of milk at 3 a.m. because it heard me say 'I could murder a latte' and took it as a work order.";

const MAX_CHARS = 200;

if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} cap`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), ENTRY, "utf8");

// Entry written verbatim: exactly one line, no trailing newline.
