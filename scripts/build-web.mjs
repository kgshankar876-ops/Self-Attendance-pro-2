import { cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const webDir = resolve(root, 'www');
const appFiles = [
  'app-state.js',
  'auth-flow.mjs',
  'cloud-sync.js',
  'drive-auth.mjs',
  'drive-sync.mjs',
  'firebase-config.js',
  'icon.svg',
  'index.html',
  'manifest.json',
  'state-merge.mjs',
  'sw.js'
];

await mkdir(webDir, { recursive: true });

for (const file of appFiles) {
  await cp(resolve(root, file), resolve(webDir, file));
}

await build({
  entryPoints: [
    resolve(root, 'native-auth.mjs'),
    resolve(root, 'native-print.mjs')
  ],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  outdir: webDir
});
