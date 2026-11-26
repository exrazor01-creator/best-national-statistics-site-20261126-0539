// NusaStat hand-in (Node 22, standard library only). The site lives in app/
// as plain static files and its screenshots in screenshots/; this program
// stages both into the output directory and writes the dossier the judge
// reads, using the kit's vendored library. vendor/makefun-frontend.ts is
// left exactly as the kit shipped it: the scorer rebuilds the dossier from
// its own copy and the two must match byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=/tmp/nusastat-out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where this file sits is the repository root, whatever the working directory.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own limits for this bounty (see the kit's reference gate):
// dossier text at most 160 KiB, at most 4 screenshots of at most 256 KiB
// each, app/ at most 993 entries and 16 MiB. Passing the same caps here
// means a dossier this program writes is one the scorer accepts.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
};

function stageFolder(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outDir, name);
  if (!existsSync(from)) return;
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

// Fail loudly, before writing anything, when the site itself is missing:
// a dossier built from an empty app/ would pass this program and fail the gate.
if (!existsSync(join(repoRoot, 'app', 'index.html'))) {
  throw new Error('NusaStat: app/index.html not found under ' + repoRoot);
}

mkdirSync(outDir, { recursive: true });
stageFolder('app');
stageFolder('screenshots');

const dossier = buildDossier(outDir, DOSSIER_CAPS);
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`NusaStat staged: app/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${outDir}`);
