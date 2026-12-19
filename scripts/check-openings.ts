/**
 * Fast check of the opening sources in `scripts/openings/` (no engine): format, legal moves, one
 * move of mine per position, note length. Prints a short summary per opening.
 *
 *   npx tsx scripts/check-openings.ts            all openings
 *   npx tsx scripts/check-openings.ts italian    only these ids
 */
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkOpening, type OpeningSource } from './openings/format';

const DIR = path.resolve('scripts/openings');

export async function loadSources(ids: string[] = []): Promise<{ file: string; src: OpeningSource }[]> {
  const files = (await readdir(DIR)).filter((f) => f.endsWith('.ts') && f !== 'format.ts').sort();
  const out: { file: string; src: OpeningSource }[] = [];
  for (const f of files) {
    if (ids.length && !ids.includes(f.slice(0, -3))) continue;
    const mod = (await import(pathToFileURL(path.join(DIR, f)).href)) as { default: OpeningSource };
    out.push({ file: f, src: mod.default });
  }
  return out;
}

const isMain = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;
if (isMain) {
  const sources = await loadSources(process.argv.slice(2));
  let failed = 0;
  for (const { file, src } of sources) {
    const { lines, problems, warnings } = checkOpening(src);
    if (src.id !== file.slice(0, -3)) problems.push(`id "${src.id}" does not match the file name`);
    const kinds = lines.reduce<Record<string, number>>((a, l) => ((a[l.line.kind] = (a[l.line.kind] ?? 0) + 1), a), {});
    const plies = lines.map((l) => l.moves.length);
    const own = lines.flatMap((l) => l.moves.filter((m) => m.mine));
    const noted = own.filter((m) => m.note).length;
    console.log(
      `${problems.length ? 'FAIL' : 'ok  '} ${src.id.padEnd(22)} ${src.color.padEnd(5)} lines ${lines.length} (${Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(', ')}), plies ${Math.min(...plies)}–${Math.max(...plies)}, my moves with a note ${noted}/${own.length}`,
    );
    for (const p of problems) console.log(`     ✗ ${p}`);
    for (const w of warnings) console.log(`     · ${w}`);
    if (problems.length) failed++;
  }
  if (!sources.length) console.log('no opening files found');
  process.exit(failed ? 1 : 0);
}
