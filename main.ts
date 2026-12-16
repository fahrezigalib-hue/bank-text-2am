import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "ALERT: $84.99 to 'definitely-not-a-scam-llc' at 2:03 AM. Balance: $12.41. We're not mad, we're just... processing this together.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
