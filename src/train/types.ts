/** Shared types of the training features (rated puzzles, opening trainer). */
import type { Color } from '../shared/types';

/** One puzzle as the app uses it. `moves[0]` is the opponent's move that starts the puzzle. */
export interface PuzzleRow {
  id: string;
  /** Position before the opponent's first move. */
  fen: string;
  /** UCI moves: opponent, me, opponent, me, … (always ends on my move). */
  moves: string[];
  rating: number;
  /** Theme names as Lichess writes them, limited to the ones the app names. */
  themes: string[];
}

/** `public/puzzles/index.json`: how many chunk files each rating bucket has. */
export interface PuzzleIndex {
  bucketSize: number;
  /** Bucket start rating (as string) → number of chunk files `<bucket>/<n>.json`. */
  buckets: Record<string, number>;
}

/** A Glicko-2 rating, in display units. */
export interface Glicko {
  rating: number;
  rd: number;
  vol: number;
}

export interface PuzzleState {
  me: Glicko;
  /** Ids of puzzles already shown (the first attempt counted). */
  seen: string[];
  played: number;
}

export interface Schedule {
  box: 0 | 1 | 2 | 3 | 4 | 5;
  dueAt: number;
  seen: number;
  /** Highest box this position ever reached (missing in old saved state). */
  best?: number;
}

export interface OpeningNode {
  uci: string;
  san: string;
  /** Opening or variation name, when the line has one from here on. */
  name?: string;
  /** Explains the move that leads to this node (plain English, one or two sentences). */
  note?: string;
  children: OpeningNode[];
}

/** What a line teaches (see `scripts/openings/format.ts`). */
export type OpeningLineKind = 'main' | 'side' | 'trap' | 'punish' | 'avoid';

/** One line of the source file, in file order. */
export interface OpeningLine {
  /** Stable id: a hash of the UCI moves joined with spaces. */
  id: string;
  kind: OpeningLineKind;
  name: string;
  /** How often opponents go into this line (1–100). Main lines default to 50, the rest to 10. */
  weight: number;
  /** UCI moves from the start position. */
  moves: string[];
}

export interface OpeningTree {
  id: string;
  name: string;
  color: Color;
  /** Where it sits in the list, e.g. "1.e4", "vs 1.d4". */
  group: string;
  /** One plain sentence: what this opening is about. */
  idea: string;
  keyIdeas: string[];
  /** All lines merged into one tree (the first move or moves of every line). */
  root: OpeningNode[];
  /** The lines in file order: main lines, side lines, traps, punishments, traps to avoid. */
  lines: OpeningLine[];
}

export interface OpeningState {
  /** Id of the opening being learned. */
  current?: string;
  /** Position key (`<tree id>:<epd hash>`) → schedule, only for positions where I move. */
  positions: Record<string, Schedule>;
  /** Tree id → ids of the lines that were learned (watched and played once). */
  learned: Record<string, string[]>;
  /** How many new lines were started on this day (local date, `YYYY-MM-DD`). */
  newToday: { day: string; count: number };
}
