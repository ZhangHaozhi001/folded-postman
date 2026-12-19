// Folded Postman entrypoint: copies the static game and its screenshots into the
// output directory and writes the dossier the scorer recomputes from them.
// Deterministic: the same repository always writes the same bytes.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, { text_max_bytes: 163840 });
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Folded Postman: game, screenshots and dossier written to ' + out);
