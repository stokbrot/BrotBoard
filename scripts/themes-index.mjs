// Lists every piece set (public/pieces/<id>/ with all 12 pieces) and every board
// (public/boards/<id>.svg) into src/ui/themeIndex.json, so a new folder or file shows up in the
// app's picker by itself. Runs before dev and build.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';

const CODES = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'];
const title = (id) => id.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const pieces = readdirSync('public/pieces')
  .filter((id) => statSync(`public/pieces/${id}`).isDirectory())
  .filter((id) => {
    const missing = CODES.filter((c) => !existsSync(`public/pieces/${id}/${c}.svg`));
    if (missing.length) console.warn(`pieces/${id}: skipped, missing ${missing.join(' ')}`);
    return missing.length === 0;
  })
  .sort()
  .map((id) => ({ id, name: title(id) }));

const attr = (svg, name) => new RegExp(`<svg[^>]*\\s${name}="([^"]+)"`).exec(svg)?.[1];
const boards = readdirSync('public/boards')
  .filter((f) => f.endsWith('.svg'))
  .sort()
  .map((f) => {
    const id = f.slice(0, -4);
    const svg = readFileSync(`public/boards/${f}`, 'utf8');
    return { id, name: attr(svg, 'data-name') ?? title(id), light: attr(svg, 'data-light') ?? '#ebecd0', dark: attr(svg, 'data-dark') ?? '#739552' };
  });

writeFileSync('src/ui/themeIndex.json', JSON.stringify({ pieces, boards }, null, 2) + '\n');
console.log(`themes: ${pieces.length} piece sets, ${boards.length} boards`);
