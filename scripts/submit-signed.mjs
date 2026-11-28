import { spawnSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { join, resolve } from 'node:path';

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

function main(args) {
  if (args.length !== 2 || args.some((arg) => !arg.trim())) {
    console.error('Usage: node scripts/submit-signed.mjs <unpacked-kit-directory> <wallet-keypair-file>');
    return 2;
  }

  const kit = resolve(args[0]);
  const keypair = resolve(args[1]);
  const cli = join(kit, 'cli', 'makefun.mjs');

  if (!isFile(cli)) {
    console.error('The kit directory must contain cli/makefun.mjs.');
    return 2;
  }
  if (!isFile(keypair)) {
    console.error('The wallet keypair must be an existing local file.');
    return 2;
  }

  const result = spawnSync(process.execPath, [cli, 'submit', '--keypair', keypair], {
    cwd: kit,
    stdio: 'inherit',
  });

  if (result.error) {
    console.error(`Could not run the make.fun CLI: ${result.error.message}`);
    return 1;
  }
  if (result.signal) {
    console.error(`The make.fun CLI was interrupted by ${result.signal}.`);
    return 1;
  }
  return result.status ?? 1;
}

process.exitCode = main(process.argv.slice(2));
