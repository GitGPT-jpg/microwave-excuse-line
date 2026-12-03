import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Microwave's Best Excuse — make.fun bounty
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// One line, at most 280 characters: the microwave's excuse for
// spinning the plate while leaving the food cold.
const line =
  "I wasn't slacking, I was marinating the moment. The plate spins so your food can enjoy the view while I work up the courage to actually heat it.";

if (line.length > 280) throw new Error(`entry is ${line.length} chars, limit is 280`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
