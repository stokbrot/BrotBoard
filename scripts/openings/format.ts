/**
 * Source format of the opening trainer: one file per opening in `scripts/openings/<id>.ts`,
 * `export default` an `OpeningSource`. Our own selection and wording (no copied book text).
 *
 * `npx tsx scripts/check-openings.ts [id ...]` checks files fast (legality, format, one move of
 * mine per position). `npx tsx scripts/build-opening-trees.ts` also checks my moves with Stockfish
 * and writes `public/openings/`.
 */
import { Chess } from 'chess.js';

export type LineKind =
  /** The repertoire itself: what I play against the opponent's best or most common replies. */
  | 'main'
  /** Other opponent replies that are common at 800–1500 (still sound or only slightly dubious). */
  | 'side'
  /** A trap I can set: a natural-looking opponent move loses quickly. Ends clearly winning for me. */
  | 'trap'
  /** The opponent makes a common mistake (not a trick of mine); I must find the punishment. */
  | 'punish'
  /** A trap the opponent can set against me: the line shows the safe move (the note says what not to play and why). */
  | 'avoid';

export const LINE_KINDS: readonly LineKind[] = ['main', 'side', 'trap', 'punish', 'avoid'];

export interface LineSource {
  kind: LineKind;
  /** Short name shown in the list, e.g. "Giuoco Pianissimo", "Fried Liver attempt", "Early queen raid". */
  name: string;
  /**
   * How often the opponent goes into this line at 800–1500, 1–100 (rough share). Used to pick the
   * opponent's replies in practice. Optional; main lines default to 50, the rest to 10.
   */
  weight?: number;
  /**
   * SAN moves from the start position, separated by spaces. Move numbers are allowed and ignored.
   * A note in braces right after a move explains that move: `e4 e5 Nf3 {Attacks e5.} Nc6`.
   * Notes: plain English, one or two short sentences, at most 160 characters, own words.
   */
  moves: string;
}

export interface OpeningSource {
  id: string;
  name: string;
  /** The side the learner plays. */
  color: 'white' | 'black';
  /** Where it sits in the list, e.g. "1.e4", "1.d4", "Flank", "vs 1.e4", "vs 1.d4", "vs others". */
  group: string;
  /** One plain sentence: what this opening is about. */
  idea: string;
  /** 3–5 short sentences: plans, pawn structure, typical piece placement. */
  keyIdeas: string[];
  lines: LineSource[];
}

export interface ParsedMove {
  san: string;
  note?: string;
}

export const MAX_NOTE = 160;

/** Splits a line into moves with their notes. Throws on unbalanced braces. */
export function parseMoves(text: string): ParsedMove[] {
  const out: ParsedMove[] = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i]!;
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === '{') {
      const end = text.indexOf('}', i);
      if (end < 0) throw new Error('unclosed {');
      const note = text.slice(i + 1, end).trim().replace(/\s+/g, ' ');
      const last = out[out.length - 1];
      if (!last) throw new Error('note before the first move');
      if (last.note) throw new Error(`two notes after ${last.san}`);
      if (note) last.note = note;
      i = end + 1;
      continue;
    }
    if (c === '}') throw new Error('stray }');
    let j = i;
    while (j < text.length && !/[\s{}]/.test(text[j]!)) j++;
    const token = text.slice(i, j);
    i = j;
    const san = token.replace(/^\d+\.(\.\.)?/, '');
    if (!san || /^\d+\.+$/.test(token)) continue;
    out.push({ san });
  }
  return out;
}

export interface CheckedMove {
  san: string;
  uci: string;
  note?: string;
  fenBefore: string;
  mine: boolean;
}

export interface CheckedLine {
  index: number;
  line: LineSource;
  moves: CheckedMove[];
}

/** Position key without move counters (transpositions match). */
export function epd(fen: string): string {
  return fen.split(' ').slice(0, 4).join(' ');
}

/** Checks one opening without an engine. Returns the replayed lines and a list of problems (empty = fine). */
export function checkOpening(src: OpeningSource): { lines: CheckedLine[]; problems: string[]; warnings: string[] } {
  const problems: string[] = [];
  const warnings: string[] = [];
  const lines: CheckedLine[] = [];
  if (!/^[a-z0-9-]+$/.test(src.id)) problems.push(`id "${src.id}": lower case, digits and dashes only`);
  if (src.color !== 'white' && src.color !== 'black') problems.push('color must be white or black');
  if (!src.name || !src.group || !src.idea) problems.push('name, group and idea are required');
  if (!Array.isArray(src.keyIdeas) || src.keyIdeas.length < 3) problems.push('keyIdeas: at least 3');
  if (!src.lines?.length) problems.push('no lines');
  if (src.lines?.[0]?.kind !== 'main') problems.push('the first line must be a main line (it is learned first)');
  const myMoveAt = new Map<string, { san: string; where: string }>();
  const names = new Set<string>();
  const sameMoves = new Map<string, string>();
  (src.lines ?? []).forEach((line, index) => {
    const where = `line ${index + 1} "${line.name}"`;
    if (!LINE_KINDS.includes(line.kind)) problems.push(`${where}: unknown kind ${line.kind}`);
    if (!line.name) problems.push(`${where}: name missing`);
    if (names.has(line.name)) problems.push(`${where}: name used twice`);
    names.add(line.name);
    if (line.weight !== undefined && !(line.weight >= 1 && line.weight <= 100)) problems.push(`${where}: weight must be 1–100`);
    let parsed: ParsedMove[];
    try {
      parsed = parseMoves(line.moves);
    } catch (e) {
      problems.push(`${where}: ${(e as Error).message}`);
      return;
    }
    const chess = new Chess();
    const moves: CheckedMove[] = [];
    for (const [ply, m] of parsed.entries()) {
      const fenBefore = chess.fen();
      const mine = (ply % 2 === 0) === (src.color === 'white');
      let mv;
      try {
        mv = chess.move(m.san);
      } catch {
        mv = null;
      }
      if (!mv) {
        problems.push(`${where}: illegal move ${ply % 2 === 0 ? `${Math.floor(ply / 2) + 1}.` : `${Math.floor(ply / 2) + 1}...`}${m.san}`);
        return;
      }
      if (m.note && m.note.length > MAX_NOTE) problems.push(`${where}: note after ${m.san} is ${m.note.length} characters (max ${MAX_NOTE})`);
      if (mine) {
        const key = epd(fenBefore);
        const prev = myMoveAt.get(key);
        if (prev && prev.san !== mv.san) problems.push(`${where}: plays ${mv.san} where ${prev.where} plays ${prev.san} (one move of mine per position)`);
        if (!prev) myMoveAt.set(key, { san: mv.san, where });
      }
      moves.push({ san: mv.san, uci: mv.from + mv.to + (mv.promotion ?? ''), fenBefore, mine, ...(m.note ? { note: m.note } : {}) });
    }
    if (moves.length < 4) problems.push(`${where}: too short`);
    if (moves.length > 0 && !moves[moves.length - 1]!.mine && (line.kind === 'main' || line.kind === 'side')) warnings.push(`${where}: ends on the opponent's move (end on mine)`);
    if (!moves.some((m) => m.note)) warnings.push(`${where}: no notes`);
    const ids = moves.map((m) => m.uci).join(' ');
    const twin = sameMoves.get(ids);
    if (twin) warnings.push(`${where}: same moves as "${twin}" (the build keeps only the first; make it longer or merge them)`);
    else sameMoves.set(ids, line.name);
    lines.push({ index, line, moves });
  });
  return { lines, problems, warnings };
}
