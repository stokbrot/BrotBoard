/**
 * Builds `public/openings/` from the sources in `scripts/openings/<id>.ts` (format: `scripts/openings/format.ts`):
 *  - every file is checked with `checkOpening` (legal moves, format, one move of mine per position);
 *    any problem stops the build (`--skip-bad` skips that file with a warning instead),
 *  - the lines of one opening are merged into a tree; a note belongs to the move just played
 *    (two different notes for the same move: the first one is kept, with a warning),
 *  - every move of the learner's side is checked with Stockfish: in main and side lines it may lose
 *    at most 0.05 expected points, in trap, punish and avoid lines at most 0.15; trap, punish and
 *    avoid lines must end at least 0.6 expected points for me. Weak opponent moves are only reported.
 *
 *   npx tsx scripts/build-opening-trees.ts [--no-engine] [--only id[,id]] [--skip-bad]
 *
 * Without `--only` the output folder is rebuilt from scratch. With `--only` only those files are
 * written and the index is updated. Run by hand; the output is committed.
 */
import { Chess } from 'chess.js';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createNodeEngine } from '../src/engine/nodeEngine';
import { EnginePool, type SearchResult } from '../src/engine/pool';
import { bookName, loadBook } from '../src/scoring/book';
import { expectedFromScore } from '../src/scoring/winChance';
import type { OpeningIndexEntry } from '../src/train/openingSource';
import type { OpeningLineKind, OpeningTree } from '../src/train/types';
import { loadSources } from './check-openings';
import { countMyPositions, mergeOpening, type Merged } from './opening-merge';
import { checkOpening, LINE_KINDS } from './openings/format';

const OUT = path.resolve('public/openings');
const NODES = 300_000;
/** A move over its limit is searched again this deep before it fails (300k nodes can be noisy). */
const DEEP_NODES = 1_500_000;
const RATING = 1500;
const THEIR_WARN_LOSS = 0.15;
/** Trap, punish and avoid lines must end at least this good for me. */
const TRICK_MIN_END = 0.6;
/** List order of the openings (unknown ids go last, by name). */
const ORDER = [
  'italian', 'ruy-lopez', 'scotch', 'vienna', 'vs-sicilian', 'vs-french', 'vs-caro-kann', 'vs-scandinavian', 'vs-other-e4',
  'london', 'queens-gambit', 'english',
  'caro-kann', 'french', 'scandinavian', 'sicilian', 'open-game', 'qgd', 'slav', 'kings-indian', 'dutch', 'budapest',
  'vs-london', 'vs-english', 'vs-nf3',
];

const args = process.argv.slice(2);
const useEngine = !args.includes('--no-engine');
const skipBad = args.includes('--skip-bad');
const onlyArg = args.find((a, i) => a.startsWith('--only=') || args[i - 1] === '--only');
const only = onlyArg ? (onlyArg.startsWith('--only=') ? onlyArg.slice(7) : onlyArg).split(',').map((s) => s.trim()).filter(Boolean) : [];

await loadBook();

function indexEntry(t: OpeningTree): OpeningIndexEntry {
  const kinds = Object.fromEntries(LINE_KINDS.map((k) => [k, t.lines.filter((l) => l.kind === k).length])) as Record<OpeningLineKind, number>;
  const first = t.lines[0]?.moves ?? [];
  const c = new Chess();
  const start = first.slice(0, 6).map((u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), ...(u.length > 4 ? { promotion: u[4]! } : {}) }).san).join(' ');
  return { id: t.id, name: t.name, color: t.color, group: t.group, idea: t.idea, lines: t.lines.length, positions: countMyPositions(t), start, kinds };
}

const sortKey = (e: { id: string; color: string; name: string }) => {
  const i = ORDER.indexOf(e.id);
  return `${e.color === 'white' ? 0 : 1}-${String(i < 0 ? 999 : i).padStart(3, '0')}-${e.name}`;
};

// ---- load and check ----
const sources = await loadSources(only);
if (only.length) {
  const missing = only.filter((id) => !sources.some((s) => s.file === `${id}.ts`));
  if (missing.length) {
    console.error(`no source file for: ${missing.join(', ')}`);
    process.exit(1);
  }
}
const built: Merged[] = [];
let bad = 0;
for (const { file, src } of sources) {
  const { lines, problems, warnings } = checkOpening(src);
  if (src.id !== file.slice(0, -3)) problems.push(`id "${src.id}" does not match the file name`);
  for (const w of warnings) console.log(`note  ${src.id}: ${w}`);
  if (problems.length) {
    for (const p of problems) console.log(`FAIL  ${src.id}: ${p}`);
    bad++;
    continue;
  }
  const merged = mergeOpening(src, lines, bookName);
  for (const w of merged.warnings) console.log(`warn  ${w}`);
  built.push(merged);
}
if (bad && !skipBad) {
  console.error(`${bad} opening file(s) have problems: fix them (or pass --skip-bad to build the others).`);
  process.exit(1);
}
if (bad) console.log(`skipped ${bad} opening file(s) with problems`);

// ---- engine ----
let failed = 0;
if (useEngine && built.length) {
  const pool = new EnginePool(createNodeEngine, 3);
  const cache = new Map<string, Promise<SearchResult>>();
  const search = (fen: string, nodes = NODES) => {
    const key = `${nodes} ${fen}`;
    let p = cache.get(key);
    if (!p) cache.set(key, (p = pool.search({ fen, nodes, multipv: 1 }, { priority: 'pass1' })));
    return p;
  };
  const toMove = (fen: string) => (fen.split(' ')[1] === 'b' ? 'black' : 'white') as 'white' | 'black';
  let checked = 0;
  for (const { tree, checks, ends } of built) {
    await Promise.all(
      checks.map(async (c) => {
        const mover = toMove(c.fenBefore);
        const after = new Chess(c.fenBefore);
        after.move({ from: c.uci.slice(0, 2), to: c.uci.slice(2, 4), ...(c.uci.length > 4 ? { promotion: c.uci[4]! } : {}) });
        if (after.isCheckmate()) {
          checked++;
          return;
        }
        const lossAt = async (nodes: number) => {
          const [b, a] = await Promise.all([search(c.fenBefore, nodes), search(after.fen(), nodes)]);
          const sb = b.lines[0]?.score;
          const sa = a.lines[0]?.score;
          if (!sb || !sa) return undefined;
          const loss = expectedFromScore(sb, mover, mover, RATING) - expectedFromScore(sa, mover, mover === 'white' ? 'black' : 'white', RATING);
          return { loss, b };
        };
        let r = await lossAt(NODES);
        if (!r) {
          console.log(`warn  ${c.where}: no engine score, not checked`);
          return;
        }
        if (c.mine && r.loss > c.maxLoss) r = (await lossAt(DEEP_NODES)) ?? r;
        checked++;
        const { loss, b } = r;
        if (c.mine && loss > c.maxLoss) {
          failed++;
          console.log(`FAIL  ${c.where}: ${c.san} loses ${loss.toFixed(3)} (max ${c.maxLoss}, best ${b.lines[0]!.pv[0]})`);
        } else if (!c.mine && loss > THEIR_WARN_LOSS) {
          console.log(`info  ${c.where}: opponent move ${c.san} loses ${loss.toFixed(3)}`);
        }
      }),
    );
    for (const end of ends) {
      const pos = new Chess(end.fen);
      const mover = toMove(end.fen);
      if (pos.isCheckmate()) {
        if (mover === tree.color) {
          failed++;
          console.log(`FAIL  ${end.where}: ends with me mated`);
        }
        continue;
      }
      const sc = (await search(end.fen)).lines[0]?.score;
      const mine = sc ? expectedFromScore(sc, tree.color, mover, RATING) : 0;
      const shown = !sc ? '?' : sc.kind === 'mate' ? `mate ${sc.value}` : `${(sc.value / 100).toFixed(1)}`;
      console.log(`end   ${end.where}: ${mine.toFixed(2)} for me (white ${shown})`);
      if (mine < TRICK_MIN_END) {
        failed++;
        console.log(`FAIL  ${end.where}: not clearly better for me at the end`);
      }
    }
  }
  pool.dispose();
  console.log(`engine-checked ${checked} moves`);
}
if (failed) {
  console.error(`${failed} engine check(s) failed: fix the opening files.`);
  process.exit(1);
}

// ---- write ----
await mkdir(OUT, { recursive: true });
let index: OpeningIndexEntry[] = [];
const ids = new Set(built.map((b) => b.tree.id));
if (only.length) {
  // Keep the other openings; drop index entries whose file is gone and stray files (old trap-*).
  const all = new Set((await loadSources()).map((s) => s.src.id));
  try {
    index = (JSON.parse(await readFile(path.join(OUT, 'index.json'), 'utf8')) as OpeningIndexEntry[]).filter((e) => !ids.has(e.id) && all.has(e.id) && e.group);
  } catch {
    index = [];
  }
  for (const f of await readdir(OUT)) if (f !== 'index.json' && !all.has(f.replace(/\.json$/, ''))) await rm(path.join(OUT, f), { recursive: true, force: true });
} else {
  for (const f of await readdir(OUT)) await rm(path.join(OUT, f), { recursive: true, force: true });
}
for (const { tree } of built) {
  await writeFile(path.join(OUT, `${tree.id}.json`), JSON.stringify(tree));
  index.push(indexEntry(tree));
}
index.sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
await writeFile(path.join(OUT, 'index.json'), JSON.stringify(index));
for (const e of index) console.log(`${e.id}: ${e.lines} lines (${LINE_KINDS.map((k) => `${k} ${e.kinds[k]}`).join(', ')}), ${e.positions} of my positions`);
