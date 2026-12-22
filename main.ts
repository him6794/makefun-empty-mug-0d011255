import { writeFileSync, mkdirSync } from 'node:fs';

// One text message from an empty desk mug at 3 PM, begging its owner for an afternoon
// refill. The gate asks for at most 160 characters.
const LINE =
  '3 PM check-in: I am empty, still warm, and have stared at the coffee pot for 40 minutes. Please refill me. One cup before the meeting — I do not ask for much.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
