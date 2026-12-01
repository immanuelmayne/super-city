// Builds the ImmaniVerse game hub into dist/immaniverse/.
// Run after `npm run build` (Super City itself stays at the root of dist/).
// ImmaniCraft is copied in from a checkout of the ImmaniCraft repository:
//   IMMANICRAFT_DIR=path/to/ImmaniCraft node scripts/build-immaniverse.mjs
// (defaults to ../ImmaniCraft, next to this repository).
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'dist/immaniverse');
const craft = resolve(root, process.env.IMMANICRAFT_DIR || '../ImmaniCraft');

if (!existsSync(resolve(root, 'dist/index.html'))) {
  console.error('dist/ is missing: run `npm run build` first.');
  process.exit(1);
}
if (!existsSync(resolve(craft, 'index.html'))) {
  console.error(`ImmaniCraft not found at ${craft}. Set IMMANICRAFT_DIR.`);
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(resolve(root, 'immaniverse'), out, { recursive: true });

// Only the files the browser game needs (not the optional Node room server).
const game = resolve(out, 'games/immanicraft');
for (const f of ['index.html', 'style.css', 'script.js', 'assets']) {
  if (existsSync(resolve(craft, f))) cpSync(resolve(craft, f), resolve(game, f), { recursive: true });
}
console.log('ImmaniVerse built into dist/immaniverse/');
