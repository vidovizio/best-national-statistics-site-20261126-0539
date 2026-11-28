// NusaStat entrypoint (Node 22, standard library only). Hands the static site in:
// copies app/ and screenshots/ beside this file into the output directory (MAKEFUN_OUTPUT_DIR,
// or /output inside the grader) and writes dossier.json there with the vendored make.fun library.
// vendor/makefun-frontend.ts is the kit's copy and must stay byte for byte unchanged.
//
// The copy walks entries in sorted order so two runs on the same repository write the same bytes.

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Mirrors the scorer's caps: text is cut at 160 KiB, screenshots at 4 files of 256 KiB,
// app/ at 993 entries and 16 MiB. The dossier is refused past these limits.
const dossierLimits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(source, target) {
  mkdirSync(target, { recursive: true });
  for (const name of readdirSync(source).sort()) {
    const from = join(source, name);
    const to = join(target, name);
    const info = statSync(from);
    if (info.isDirectory()) copyTree(from, to);
    else if (info.isFile()) copyFileSync(from, to);
  }
}

function countEntries(dir) {
  let files = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const info = statSync(join(dir, name));
    if (info.isDirectory()) {
      const nested = countEntries(join(dir, name));
      files += nested.files + 1;
      bytes += nested.bytes;
    } else {
      files += 1;
      bytes += info.size;
    }
  }
  return { files, bytes };
}

mkdirSync(outputDir, { recursive: true });

const appSource = join(repoRoot, 'app');
copyTree(appSource, join(outputDir, 'app'));

const shotsSource = join(repoRoot, 'screenshots');
if (existsSync(shotsSource)) copyTree(shotsSource, join(outputDir, 'screenshots'));

const appTotal = countEntries(join(outputDir, 'app'));
if (appTotal.files > dossierLimits.app_max_files || appTotal.bytes > dossierLimits.app_max_bytes) {
  throw new Error(`app/ exceeds the gate's caps: ${appTotal.files} entries, ${appTotal.bytes} bytes`);
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, dossierLimits));
console.log(`NusaStat handed in to ${outputDir}: app/ ${appTotal.files} entries, ${appTotal.bytes} bytes`);
