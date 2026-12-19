/** Which line to play next in each drill. Pure: time and randomness are passed in. */
import { isLineLearned } from './openingState';
import { isTrick, KIND_ORDER, myKeys, type Line } from './openingTree';
import { isDue } from './schedule';
import type { OpeningState } from './types';

/** Learn: next new line, practise: due positions, traps: trick lines, playout: random replies, weakest: lowest boxes, line: one chosen line. */
export type DrillMode = 'learn' | 'practise' | 'traps' | 'playout' | 'weakest' | 'line';

const rank = (l: Line) => (isTrick(l.kind) ? 2 : KIND_ORDER.indexOf(l.kind));

/** Learning order: main lines, then side lines, then traps, punishments and traps to avoid (file order inside). */
export function learningOrder(lines: Line[]): Line[] {
  return lines.map((l, i) => ({ l, i })).sort((a, b) => rank(a.l) - rank(b.l) || a.i - b.i).map((x) => x.l);
}

/** The next line to learn, or null when every line is learned. */
export function nextToLearn(state: OpeningState, treeId: string, lines: Line[]): Line | null {
  return learningOrder(lines).find((l) => !isLineLearned(state, treeId, l)) ?? null;
}

export interface DrillChoice {
  line: Line;
  due: number;
}

function dueInfo(line: Line, state: OpeningState, now: number): { due: number; first: number } {
  let due = 0;
  let first = Infinity;
  for (const k of myKeys([line])) {
    const s = state.positions[k];
    if (s && isDue(s, now)) {
      due++;
      first = Math.min(first, s.dueAt);
    }
  }
  return { due, first };
}

/**
 * Practise: among the given (learned) lines, the one with the most due positions (ties: the
 * earliest due position, then file order). `avoid` skips the line just played when another has due positions.
 */
export function pickDue(lines: Line[], state: OpeningState, now: number, avoid?: string): DrillChoice | null {
  let best: (DrillChoice & { first: number }) | null = null;
  for (const line of lines) {
    if (line.id === avoid && lines.length > 1) continue;
    const { due, first } = dueInfo(line, state, now);
    if (!due) continue;
    if (!best || due > best.due || (due === best.due && first < best.first)) best = { line, due, first };
  }
  if (!best && avoid) return pickDue(lines, state, now);
  return best ? { line: best.line, due: best.due } : null;
}

/** Boxes of my positions in a line (missing = 0). */
function boxes(line: Line, state: OpeningState): number[] {
  return myKeys([line]).map((k) => state.positions[k]?.box ?? 0);
}

/** From a pool, the first entry not played in this round; when the round is over, start again (not with the last one). */
function nextInRound<T extends { line: Line }>(pool: T[], played: Set<string>, last?: string): T | null {
  return pool.find((x) => !played.has(x.line.id)) ?? pool.find((x) => x.line.id !== last) ?? pool[0] ?? null;
}

/**
 * Traps & tricks: trap, punish and avoid lines, due or not. Learned ones first (most due, then
 * lowest box, then file order); new ones are learned when `canLearn`.
 */
export function pickTraps(
  state: OpeningState,
  treeId: string,
  lines: Line[],
  now: number,
  played: Set<string>,
  canLearn: boolean,
  last?: string,
): { line: Line; learn: boolean } | null {
  const tricks = lines.filter((l) => isTrick(l.kind));
  const known = tricks
    .filter((l) => isLineLearned(state, treeId, l))
    .map((line, i) => ({ line, i, due: dueInfo(line, state, now).due, min: Math.min(...boxes(line, state)), learn: false }))
    .sort((a, b) => b.due - a.due || a.min - b.min || a.i - b.i);
  const fresh = canLearn ? tricks.filter((l) => !isLineLearned(state, treeId, l)).map((line) => ({ line, learn: true })) : [];
  const open = [...known, ...fresh].find((x) => !played.has(x.line.id));
  const pick = open ?? nextInRound(known, played, last);
  return pick ? { line: pick.line, learn: pick.learn } : null;
}

/** Weakest: the learned line with the lowest average box (ties: lowest single box, then file order). */
export function pickWeakest(state: OpeningState, treeId: string, lines: Line[], played: Set<string>, last?: string): Line | null {
  const pool = lines
    .filter((l) => isLineLearned(state, treeId, l))
    .map((line, i) => {
      const b = boxes(line, state);
      return { line, i, avg: b.reduce((a, x) => a + x, 0) / Math.max(1, b.length), min: Math.min(...b) };
    })
    .sort((a, b) => a.avg - b.avg || a.min - b.min || a.i - b.i);
  return nextInRound(pool, played, last)?.line ?? null;
}

/**
 * Play it out: walks the given lines from the start. At the opponent's turn a reply is drawn at
 * random, weighted by the summed weights of the lines below it; my move is the repertoire move.
 * Goes on until no line continues and returns the line that ends there. `rand` returns [0, 1).
 */
export function pickPlayout(lines: Line[], rand: () => number): Line | null {
  let cands = lines.filter((l) => l.moves.length > 0);
  if (!cands.length) return null;
  for (let i = 0; ; i++) {
    const going = cands.filter((l) => l.moves.length > i);
    if (!going.length) break;
    const options = new Map<string, number>();
    for (const l of going) options.set(l.moves[i]!.uci, (options.get(l.moves[i]!.uci) ?? 0) + Math.max(1, l.weight));
    let uci = going[0]!.moves[i]!.uci;
    if (!going[0]!.moves[i]!.mine && options.size > 1) {
      const total = [...options.values()].reduce((a, x) => a + x, 0);
      let r = rand() * total;
      for (const [u, w] of options) {
        uci = u;
        if ((r -= w) < 0) break;
      }
    }
    cands = going.filter((l) => l.moves[i]!.uci === uci);
  }
  // Every remaining line has the same moves; the first one (file order) names it.
  return cands[0] ?? null;
}
