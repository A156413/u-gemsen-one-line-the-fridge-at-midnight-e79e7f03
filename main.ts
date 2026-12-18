// One Line: The Fridge at Midnight — writes the entry line to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Opening the fridge at midnight turns it into a vending machine " +
  "that only accepts dignity and pays out shredded cheese by the handful.";

function verify(line: string): string {
  if (!line.trim()) throw new Error("entry must not be blank");
  if (line !== line.trim()) throw new Error("entry must not have leading/trailing whitespace");
  if (/[\r\n]/.test(line)) throw new Error("entry must be one line");
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${line.length}`);
  }
  return line;
}

const line = verify(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const path = join(outDir, "entry.txt");
writeFileSync(path, line, "utf8");
chmodSync(path, 0o644);
console.log(line);
