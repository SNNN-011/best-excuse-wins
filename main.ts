// Best Excuse Wins — a tiny deterministic program that writes one line:
// the funniest excuse for missing a deadline, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I sent it at 4:59 on Friday — to the shared drive, last year's inbox, and a Mike who quit in March.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n");
