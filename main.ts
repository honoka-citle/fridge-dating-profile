import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "34, single: buys kale like a man with plans, eats cheese at 1 a.m.; four mustards, one mystery Tupperware he's afraid to open — swipe right, I'll keep your leftovers cold and his secrets colder.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
