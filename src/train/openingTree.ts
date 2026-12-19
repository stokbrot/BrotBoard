/** Opening trees: lines, my positions, keys. Pure. */
import { Chess } from 'chess.js';
import { epdOf, hash53 } from '../scoring/book';
import type { OpeningLineKind, OpeningNode, OpeningTree } from './types';

export interface LineMove {
  uci: string;
  san: string;
  /** Position before the move. */
  fenBefore: string;
  /** Position after the move. */
  fenAfter: string;
  /** True when this is a move of the side the learner plays. */
  mine: boolean;
  /** Schedule key of the position before the move (only used when mine). */
  key: string;
  /** Opening name from here on (from the book), when it changes. */
  name?: string;
  /** Explains this move. */
  note?: string;
}

export interface Line {
  /** Stable id: a hash of the moves. */
  id: string;
  kind: OpeningLineKind;
  name: string;
  weight: number;
  moves: LineMove[];
  /**
   * Trap, punish and avoid lines: index of the opponent's move where the line leaves the main and
   * side lines (their mistake, or the trap they set). Undefined for main and side lines.
   */
  twist?: number;
}

export const KIND_ORDER: readonly OpeningLineKind[] = ['main', 'side', 'trap', 'punish', 'avoid'];
export const KIND_TITLE: Record<OpeningLineKind, string> = {
  main: 'Main lines',
  side: 'Sidelines',
  trap: 'Traps you can set',
  punish: 'Punish their mistakes',
  avoid: 'Traps to avoid',
};
/** Short badge text shown during a run. */
export const KIND_BADGE: Record<OpeningLineKind, string> = { main: 'Main line', side: 'Sideline', trap: 'Trap', punish: 'Punish', avoid: 'Avoid' };

export const isTrick = (kind: OpeningLineKind) => kind === 'trap' || kind === 'punish' || kind === 'avoid';

export function positionKey(treeId: string, fen: string): string {
  return `${treeId}:${hash53(epdOf(fen)).toString(36)}`;
}

export function lineId(uci: string[]): string {
  return hash53(uci.join(' ')).toString(36);
}

export function toMove(fen: string): 'white' | 'black' {
  return fen.split(' ')[1] === 'b' ? 'black' : 'white';
}

const START = new Chess().fen();

function play(fen: string, uci: string): { san: string; fen: string } | null {
  const c = new Chess(fen);
  try {
    const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), ...(uci.length > 4 ? { promotion: uci[4]! } : {}) });
    return { san: m.san, fen: c.fen() };
  } catch {
    return null;
  }
}

/** Replays UCI moves along the tree (for notes and names). Null when a move is illegal. */
function replay(tree: OpeningTree, uci: string[]): LineMove[] | null {
  const out: LineMove[] = [];
  let fen = START;
  let level: OpeningNode[] | undefined = tree.root;
  for (const u of uci) {
    const r = play(fen, u);
    if (!r) return null;
    const node: OpeningNode | undefined = level?.find((n) => n.uci === u);
    const mine = toMove(fen) === tree.color;
    out.push({ uci: u, san: r.san, fenBefore: fen, fenAfter: r.fen, mine, key: positionKey(tree.id, fen), ...(node?.name ? { name: node.name } : {}), ...(node?.note ? { note: node.note } : {}) });
    level = node?.children;
    fen = r.fen;
  }
  return out;
}

/** Root-to-leaf paths of the tree (for files without a line list). */
function leafPaths(nodes: OpeningNode[], acc: string[] = [], out: string[][] = []): string[][] {
  for (const n of nodes) {
    const next = [...acc, n.uci];
    if (n.children.length) leafPaths(n.children, next, out);
    else out.push(next);
  }
  return out;
}

/** All lines of the tree in file order, with notes, kinds and the twist of trick lines. */
export function enumerateLines(tree: OpeningTree): Line[] {
  const src = Array.isArray(tree.lines) && tree.lines.length
    ? tree.lines
    : leafPaths(tree.root).map((moves, i) => ({ id: lineId(moves), kind: 'main' as const, name: `Line ${i + 1}`, weight: 50, moves }));
  const out: Line[] = [];
  for (const l of src) {
    const moves = replay(tree, l.moves);
    if (!moves || !moves.length) continue; // a broken line must not break the screen
    out.push({ id: l.id || lineId(l.moves), kind: l.kind, name: l.name, weight: l.weight > 0 ? l.weight : l.kind === 'main' ? 50 : 10, moves });
  }
  // Where trick lines leave the main and side lines.
  const prefixes = new Set<string>();
  for (const l of out) {
    if (isTrick(l.kind)) continue;
    let p = '';
    for (const m of l.moves) prefixes.add((p = p ? `${p} ${m.uci}` : m.uci));
  }
  for (const l of out) {
    if (!isTrick(l.kind)) continue;
    let p = '';
    let leave = l.moves.length;
    for (const [i, m] of l.moves.entries()) {
      p = p ? `${p} ${m.uci}` : m.uci;
      if (!prefixes.has(p)) {
        leave = i;
        break;
      }
    }
    const twist = l.moves.findIndex((m, i) => i >= leave && !m.mine);
    if (twist >= 0) l.twist = twist;
  }
  return out;
}

/** Keys of every position where the learner moves, once each. */
export function myKeys(lines: Line[]): string[] {
  const set = new Set<string>();
  for (const l of lines) for (const m of l.moves) if (m.mine) set.add(m.key);
  return [...set];
}

/** The name of the opening at the end of a line (last named node from the book). */
export function lineName(line: Line): string | undefined {
  for (let i = line.moves.length - 1; i >= 0; i--) if (line.moves[i]!.name) return line.moves[i]!.name;
  return undefined;
}
