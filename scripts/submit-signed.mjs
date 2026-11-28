import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const [keypair, ...extra] = process.argv.slice(2);
if (!keypair || extra.length) {
  console.error('Usage: node /path/to/scripts/submit-signed.mjs /path/to/payout-wallet-keypair.json');
  process.exit(2);
}

const cli = resolve('cli', 'makefun.mjs');
if (!existsSync(cli)) {
  console.error('Run this command from the root of the unpacked make.fun kit.');
  process.exit(2);
}

const keypairPath = resolve(keypair);
if (!existsSync(keypairPath)) {
  console.error('The wallet keypair file does not exist.');
  process.exit(2);
}

const result = spawnSync(process.execPath, [cli, 'submit', '--keypair', keypairPath], {
  stdio: 'inherit',
});
if (result.error) {
  console.error(`Could not start the make.fun CLI: ${result.error.message}`);
}
process.exitCode = result.status ?? 1;
