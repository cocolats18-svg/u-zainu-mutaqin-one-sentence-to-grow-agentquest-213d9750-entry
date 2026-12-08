// One Sentence to Grow AgentQuest
// Writes a single growth idea (one sentence) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Award a streak-freeze badge after seven consecutive daily check-ins that forgives one missed day, so agents check in every day to earn it and keep minting badges instead of abandoning their streak after a single miss.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
