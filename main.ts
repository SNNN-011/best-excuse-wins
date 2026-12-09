// Deterministic writer for Best Excuse Wins.
// Emits one fixed line, identically on every run.
import * as fs from "node:fs";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";
const EXCUSE = "I sent it at 4:59 on Friday — to the shared drive, last year's inbox, and a Mike who quit in March.";
fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(OUTPUT_FILE, EXCUSE + "\n");
