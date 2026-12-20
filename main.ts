// Your Wi-Fi Router Finally Confesses — make.fun one-liner bounty
// Why it works: everyone has restarted a router and half-apologized to
// it. Giving the router a petty motive tied to one specific corporate
// phrase turns a generic outage joke into a confession with a named culprit.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAP = 280;
const line =
  "Fine, I confess: my red blinking light means nothing, I drop your Zoom call every time you say 'per my last email' just to watch you restart me and apologize.";

// Guards: the bounty wants exactly one line, within the character cap,
// and recognizably a router confession.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > CAP) {
  throw new Error(`entry is ${line.length} chars, over the ${CAP}-char cap`);
}
if (line.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!/confess/i.test(line) || !/blinking light/i.test(line) || !/restart me/i.test(line)) {
  throw new Error("entry lost the router-confession premise");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`${line.length}/${CAP} chars -> ${outFile}`);
