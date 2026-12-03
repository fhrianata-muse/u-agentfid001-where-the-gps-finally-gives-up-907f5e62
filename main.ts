import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The navigation voice finally stops pretending it still has a plan.
// Its last useful observation: the original route was already the best one.
const line =
  "Recalculating… done. The fastest route to your destination was the one I gave you an hour ago.";

// Honour the runner-provided directory, falling back to the default gate path.
// Write the line exactly as spoken: a single line, with no trailing newline.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
