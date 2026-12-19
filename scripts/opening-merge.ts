/**
 * Merges the checked lines of one opening source into the tree the app loads. Pure (the book
 * name lookup is passed in), so it is unit-tested; used by `build-opening-trees.ts`.
 */
import { Chess } from 'chess.js';
import { bookKey, hash53 } from '../src/scoring/book';
import type { OpeningLine, OpeningLineKind, OpeningNode, OpeningTree } from '../src/train/types';
import type { CheckedLine, OpeningSource } from './openings/format';

/** Largest loss (expected points) allowed for my moves, by line kind. */
export const MAX_LOSS: Record<OpeningLineKind, number> = { main: 0.05, side: 0.05, trap: 0.15, punish: 0.15, avoid: 0.15 };
/**
 * Limit for my moves in the trunk (the moves every line of the file starts with): they define the
 * opening, which is the learner's choice (the Budapest's 2...e5 is a little worse for Black by the
 * engine, and that is fine), so only a real mistake fails there.
 */
export const TRUNK_MAX_LOSS = 0.15;

/** Number of plies all lines share from the start. */
export function trunkLength(lines: { uci: string }[][]): number {
  if (!lines.length) return 0;
  let n = 0;
  for (;;) {
    const u = lines[0]![n]?.uci;
    if (!u || lines.some((l) => l[n]?.uci !== u)) return n;
    n++;
  }
}

/** One move to check with the engine (each position + move once, with the strictest limit). */
export interface MoveCheck {
  fenBefore: string;
  uci: string;
  san: string;
  mine: boolean;
  maxLoss: number;
  where: string;
}

export interface Merged {
  tree: OpeningTree;
  checks: MoveCheck[];
  /** Final positions of trap, punish and avoid lines (must be clearly better for me). */
  ends: { fen: string; where: string }[];
  warnings: string[];
}

export const lineIdOf = (uci: string[]) => hash53(uci.join(' ')).toString(36);

export function mergeOpening(src: OpeningSource, checked: CheckedLine[], nameOf: (fen: string) => string | undefined = () => undefined): Merged {
  const root: OpeningNode[] = [];
  const checks = new Map<string, MoveCheck>();
  const ends: Merged['ends'] = [];
  const lines: OpeningLine[] = [];
  const warnings: string[] = [];
  const seen = new Set<string>();
  const trunk = trunkLength(checked.map((c) => c.moves));
  for (const { index, line, moves } of checked) {
    const where = `${src.id} line ${index + 1} "${line.name}"`;
    const uci = moves.map((m) => m.uci);
    const id = uci.join(' ');
    if (seen.has(id)) {
      // The same moves would get the same id: keep the first line.
      warnings.push(`${where}: same moves as an earlier line, left out`);
      continue;
    }
    seen.add(id);
    let siblings = root;
    let parentName: string | undefined;
    const chess = new Chess();
    for (const [ply, m] of moves.entries()) {
      chess.move({ from: m.uci.slice(0, 2), to: m.uci.slice(2, 4), ...(m.uci.length > 4 ? { promotion: m.uci[4]! } : {}) });
      let node = siblings.find((n) => n.uci === m.uci);
      if (!node) {
        node = { uci: m.uci, san: m.san, children: [] };
        const name = nameOf(chess.fen());
        if (name && name !== parentName) node.name = name;
        siblings.push(node);
      }
      // A note belongs to the move just played; the first line that explains it wins.
      if (m.note) {
        if (!node.note) node.note = m.note;
        else if (node.note !== m.note) warnings.push(`${where}: a different note for ${m.san} at ply ${ply + 1} than an earlier line; the first one is kept`);
      }
      if (node.name) parentName = node.name;
      siblings = node.children;
      const key = `${bookKey(m.fenBefore)} ${m.uci}`;
      const maxLoss = ply < trunk ? Math.max(MAX_LOSS[line.kind], TRUNK_MAX_LOSS) : MAX_LOSS[line.kind];
      const prev = checks.get(key);
      if (!prev) checks.set(key, { fenBefore: m.fenBefore, uci: m.uci, san: m.san, mine: m.mine, maxLoss, where: `${where} ply ${ply + 1}` });
      else if (maxLoss < prev.maxLoss) prev.maxLoss = maxLoss;
    }
    if (line.kind === 'trap' || line.kind === 'punish' || line.kind === 'avoid') ends.push({ fen: chess.fen(), where });
    lines.push({ id: lineIdOf(uci), kind: line.kind, name: line.name, weight: line.weight ?? (line.kind === 'main' ? 50 : 10), moves: uci });
  }
  const tree: OpeningTree = { id: src.id, name: src.name, color: src.color, group: src.group, idea: src.idea, keyIdeas: src.keyIdeas, root, lines };
  return { tree, checks: [...checks.values()], ends, warnings };
}

/** Number of distinct positions (EPD) where the learner moves. */
export function countMyPositions(tree: OpeningTree): number {
  const set = new Set<string>();
  for (const l of tree.lines) {
    const c = new Chess();
    for (const [ply, u] of l.moves.entries()) {
      if ((ply % 2 === 0) === (tree.color === 'white')) set.add(bookKey(c.fen()));
      c.move({ from: u.slice(0, 2), to: u.slice(2, 4), ...(u.length > 4 ? { promotion: u[4]! } : {}) });
    }
  }
  return set.size;
}
