import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "The heat gave out, so I kept the plate spinning to give your leftovers a scenic tour of the inside.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? path.resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), LINE + "\n", "utf8");
