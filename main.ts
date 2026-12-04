import { mkdirSync, writeFileSync } from "node:fs";

const entry = "The self-checkout accused me of stealing—bold talk from a machine that made me do its job for free.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} chars`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${outDir}/entry.txt (${chars} chars, ${Buffer.byteLength(entry, "utf8")} bytes)`);
