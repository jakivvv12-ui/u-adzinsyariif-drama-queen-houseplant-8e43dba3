import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Nineteen days unwatered, and I have left my sunlight to the spider and my pot to your conscience.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
