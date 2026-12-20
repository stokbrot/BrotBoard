/**
 * Checks a line with Stockfish: the loss of every move (in expected points for the side that moved)
 * and the result at the end for the learner. With --best, also the engine's top moves at the end
 * (to find or check a trap or a refutation).
 *
 *   npx tsx scripts/eval-line.ts white "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#"
 *   npx tsx scripts/eval-line.ts black "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5" --best
 *   npx tsx scripts/eval-line.ts --opening italian            every line of scripts/openings/italian.ts
 *   npx tsx scripts/eval-line.ts --opening italian --line "Légal's Mate"
 *
 * Uses 2 engines and the same nodes and limits as the build (scripts/openings/README.md).
 */
import { Chess } from 'chess.js';
import { createNodeEngine } from '../src/engine/nodeEngine';
import { EnginePool, type SearchResult } from '../src/engine/pool';
import { expectedFromScore } from '../src/scoring/winChance';
import type { WhiteScore } from '../src/shared/types';
import { loadSources } from './check-openings';
import { MAX_LOSS as LIMIT, TRUNK_MAX_LOSS, trunkLength } from './opening-merge';
import { checkOpening, parseMoves, type LineKind } from './openings/format';

const NODES = 300_000;
const DEEP_NODES = 1_500_000; // a move over its limit is searched again this deep, as in the build
const RATING = 1500;
const END_MIN = 0.6;

type Side = 'white' | 'black';
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const pool = new EnginePool(createNodeEngine, 2);
const cache = new Map<string, Promise<SearchResult>>();
function search(fen: string, multipv = 1, nodes = NODES): Promise<SearchResult> {
  const key = `${multipv}|${nodes}|${fen}`;
  let p = cache.get(key);
  if (!p) cache.set(key, (p = pool.search({ fen, nodes, multipv }, { priority: 'pass1' })));
  return p;
}
const toMove = (fen: string): Side => (fen.split(' ')[1] === 'b' ? 'black' : 'white');
function show(score: WhiteScore | undefined): string {
  if (!score) return '?';
  if (score.kind === 'mate') return score.value === 0 ? 'mate' : `M${score.value}`;
  return `${score.value >= 0 ? '+' : ''}${(score.value / 100).toFixed(2)}`;
}

async function evalLine(me: Side, text: string, kind: LineKind | undefined, label: string, best: boolean, trunk = 0): Promise<boolean> {
  const chess = new Chess();
  const plies: { san: string; fenBefore: string; fenAfter: string; mover: Side; mineMove: boolean }[] = [];
  for (const m of parseMoves(text)) {
    const fenBefore = chess.fen();
    const mover = toMove(fenBefore);
    const mv = chess.move(m.san);
    plies.push({ san: mv.san, fenBefore, fenAfter: chess.fen(), mover, mineMove: mover === me });
  }
  console.log(`\n${label} (${me}${kind ? `, ${kind}` : ''})`);
  let ok = true;
  const lossAt = async (p: (typeof plies)[number], nodes: number) => {
    const [b, a] = await Promise.all([search(p.fenBefore, 1, nodes), search(p.fenAfter, 1, nodes)]);
    const sb = b.lines[0]?.score;
    const sa = a.lines[0]?.score;
    if (!sb || !sa) return undefined;
    const loss = Math.max(0, expectedFromScore(sb, p.mover, p.mover, RATING) - expectedFromScore(sa, p.mover, toMove(p.fenAfter), RATING));
    return { loss, sa };
  };
  const limitAt = (i: number) => (i < trunk ? Math.max(LIMIT[kind ?? 'main'], TRUNK_MAX_LOSS) : LIMIT[kind ?? 'main']);
  const results = await Promise.all(
    plies.map(async (p, i) => {
      const r = await lossAt(p, NODES);
      if (r && p.mineMove && r.loss > limitAt(i)) return { ...((await lossAt(p, DEEP_NODES)) ?? r), deep: true };
      return r && { ...r, deep: false };
    }),
  );
  plies.forEach((p, i) => {
    const r = results[i];
    if (!r) return;
    const { loss, sa } = r;
    const limit = limitAt(i);
    const n = Math.floor(i / 2) + 1;
    const moveText = `${n}${p.mover === 'white' ? '.' : '...'}${p.san}`;
    let mark = '';
    if (p.mineMove && loss > limit) {
      mark = `  ✗ my move loses ${loss.toFixed(3)} (limit ${limit}${r.deep ? ', confirmed deep' : ''})`;
      ok = false;
    } else if (!p.mineMove && loss >= 0.15) mark = `  · opponent mistake (−${loss.toFixed(2)})`;
    console.log(`  ${moveText.padEnd(12)} eval after ${show(sa).padStart(6)}  loss ${loss.toFixed(2)}${mark}`);
  });
  const last = plies[plies.length - 1];
  if (last && (chess.isCheckmate() || chess.isDraw())) {
    // The engine gives no score here: judge the final position directly.
    const mine = chess.isCheckmate() ? (last.mover === me ? 1 : 0) : 0.5;
    const strong = kind === 'trap' || kind === 'punish' || kind === 'avoid';
    if (strong && mine < END_MIN) ok = false;
    console.log(`  end: ${chess.isCheckmate() ? 'checkmate' : 'draw'}, ${mine.toFixed(2)} expected for me`);
  } else if (last) {
    const end = await search(last.fenAfter, best ? 3 : 1);
    const sc = end.lines[0]?.score;
    const mine = sc ? expectedFromScore(sc, me, toMove(last.fenAfter), RATING) : 0;
    const strong = kind === 'trap' || kind === 'punish' || kind === 'avoid';
    const endOk = !strong || mine >= END_MIN;
    if (!endOk) ok = false;
    console.log(`  end: ${show(sc)} (white view), ${mine.toFixed(2)} expected for me${strong ? (endOk ? '  ✓ clearly better' : `  ✗ needs at least ${END_MIN}`) : ''}`);
    if (best) {
      for (const l of end.lines) {
        const pv = new Chess(last.fenAfter);
        const sans = l.pv.slice(0, 6).map((u) => pv.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san);
        console.log(`    best: ${show(l.score).padStart(6)}  ${sans.join(' ')}`);
      }
    }
  }
  return ok;
}

let allOk = true;
const opening = flag('--opening');
const best = args.includes('--best');
if (opening) {
  const [entry] = await loadSources([opening]);
  if (!entry) throw new Error(`no scripts/openings/${opening}.ts`);
  const only = flag('--line');
  const trunk = trunkLength(checkOpening(entry.src).lines.map((l) => l.moves));
  for (const line of entry.src.lines) {
    if (only && line.name !== only) continue;
    if (!(await evalLine(entry.src.color, line.moves, line.kind, `${entry.src.id}: ${line.name}`, best, trunk))) allOk = false;
  }
} else {
  const [side, text] = args.filter((a) => !a.startsWith('--'));
  if ((side !== 'white' && side !== 'black') || !text) {
    console.log('usage: eval-line.ts white|black "<SAN moves>" [--best] [--kind trap]  |  --opening <id> [--line "<name>"] [--best]');
    process.exit(2);
  }
  if (!(await evalLine(side, text, flag('--kind') as LineKind | undefined, 'line', best))) allOk = false;
}
pool.dispose();
process.exit(allOk ? 0 : 1);
