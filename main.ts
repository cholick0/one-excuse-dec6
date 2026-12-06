import { writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse — a single funny sentence excusing another delay
// at a game studio. The gate accepts UTF-8 text of 1 to 200 characters
// that is not only white space, written to entry.txt in the output dir.
const line =
  "We are delaying launch again because the studio dog fell asleep on our only build server, and after three years of crunch, nobody here will wake the one team member who is resting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
