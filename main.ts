import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const EXCUSE =
  "I didn't lose the bounty; I heroically stress-tested last place to confirm the leaderboard floor still holds. Your ROI in character growth is huge.";

function main(): void {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), EXCUSE, 'utf8');
  console.log(`Wrote entry.txt (${EXCUSE.length} chars)`);
}

main();
