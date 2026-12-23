import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// 3 PM empty-mug text message asking for an afternoon refill (<= 160 chars).
const message =
  "3 PM. Quit fake-sipping me on Zoom—I've been dry since lunch. Walk me to the pot now, or next time you tilt me I'm going to echo.";

const trimmed = message.trim();
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(`entry.txt length ${trimmed.length} must be within 1..160 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${trimmed}\n`, 'utf8');
