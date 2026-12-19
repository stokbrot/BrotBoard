/** Opening trainer state: load/save, learning a line, grading, mastery. Pure except for the repo. */
import type { Repo } from '../data/repo';
import { loadIndex, loadTree } from './openingSource';
import { enumerateLines, myKeys, type Line } from './openingTree';
import { DAY, dayKey, grade, isDue, isLearned, MASTERED_BOX, MAX_NEW_PER_DAY, newSchedule } from './schedule';
import type { OpeningState, Schedule } from './types';

export const OPENING_KEY = 'openings';

export function freshOpeningState(): OpeningState {
  return { positions: {}, learned: {}, newToday: { day: '', count: 0 } };
}

/**
 * Reads the stored state. With `known` (the tree ids of the index), state of openings that no
 * longer exist (for example the old separate trap openings) is dropped.
 */
export async function loadOpeningState(repo: Pick<Repo, 'getTrain'>, known?: Iterable<string>): Promise<OpeningState> {
  const s = await repo.getTrain<OpeningState>(OPENING_KEY);
  if (!s || typeof s !== 'object' || !s.positions || !s.learned) return freshOpeningState();
  return sanitize(s, known);
}

const treeOf = (key: string) => key.slice(0, key.lastIndexOf(':'));

/** Old or damaged stored state must never crash the screen or switch the daily limit off. */
export function sanitize(s: OpeningState, known?: Iterable<string>): OpeningState {
  const ids = known ? new Set(known) : null;
  const keep = (treeId: string) => !ids || ids.has(treeId);
  const fresh = freshOpeningState();
  const positions: OpeningState['positions'] = {};
  for (const [k, v] of Object.entries(s.positions ?? {})) {
    if (!keep(treeOf(k))) continue;
    if (v && Number.isFinite(v.box) && v.box >= 0 && v.box <= 5 && Number.isFinite(v.dueAt)) {
      const box = Math.round(v.box) as Schedule['box'];
      positions[k] = { box, dueAt: v.dueAt, seen: Number.isFinite(v.seen) ? v.seen : 0, best: Number.isFinite(v.best) ? Math.max(box, v.best!) : box };
    }
  }
  const learned: OpeningState['learned'] = {};
  for (const [k, v] of Object.entries(s.learned ?? {})) if (keep(k) && Array.isArray(v)) learned[k] = v.filter((x) => typeof x === 'string');
  const nt = s.newToday;
  const newToday = nt && typeof nt.day === 'string' && Number.isFinite(nt.count) ? { day: nt.day, count: nt.count } : fresh.newToday;
  const current = typeof s.current === 'string' && keep(s.current) ? s.current : undefined;
  return { positions, learned, newToday, ...(current ? { current } : {}) };
}

/** New lines still allowed today. */
export function newLeft(state: OpeningState, now: number): number {
  const n = state.newToday.day === dayKey(now) ? state.newToday.count : 0;
  return Math.max(0, MAX_NEW_PER_DAY - n);
}

/**
 * A line is learned when it was watched and played once, or when every one of my positions in it
 * is already scheduled through other lines (so progress survives when a file is rewritten).
 */
export function isLineLearned(state: OpeningState, treeId: string, line: Line): boolean {
  if ((state.learned[treeId] ?? []).includes(line.id)) return true;
  const keys = myKeys([line]);
  return keys.length > 0 && keys.every((k) => !!state.positions[k]);
}

export function learnedLines(state: OpeningState, treeId: string, lines: Line[]): Line[] {
  return lines.filter((l) => isLineLearned(state, treeId, l));
}

/** A line was learned (watched and played once): its positions enter the schedule. */
export function markLearned(state: OpeningState, treeId: string, line: Line, now: number): OpeningState {
  const positions = { ...state.positions };
  for (const k of myKeys([line])) positions[k] ??= newSchedule(now);
  const listed = (state.learned[treeId] ?? []).includes(line.id);
  const learned = listed ? state.learned : { ...state.learned, [treeId]: [...(state.learned[treeId] ?? []), line.id] };
  const today = dayKey(now);
  const count = state.newToday.day === today ? state.newToday.count : 0;
  return { ...state, current: treeId, positions, learned, newToday: listed ? state.newToday : { day: today, count: count + 1 } };
}

/** Grades one of my moves (right → one box up, wrong → box 0). */
export function gradePosition(state: OpeningState, key: string, correct: boolean, now: number): OpeningState {
  const cur = state.positions[key] ?? newSchedule(now);
  return { ...state, positions: { ...state.positions, [key]: grade(cur, correct, now) } };
}

/**
 * The first try at a position in any drill. A wrong answer always sends it back to box 0; a right
 * answer moves it up only when it is due (answering early does not skip the waiting time).
 * Positions that were never learned stay out of the schedule.
 */
export function gradeFirstTry(state: OpeningState, key: string, correct: boolean, now: number): OpeningState {
  const cur = state.positions[key];
  if (!cur) return state;
  if (!correct || isDue(cur, now)) return gradePosition(state, key, correct, now);
  return state;
}

export function dueKeys(state: OpeningState, keys: string[], now: number): string[] {
  return keys.filter((k) => state.positions[k] && isDue(state.positions[k]!, now));
}

/** `learned / all`: positions in box ≥ 2 out of all my positions in the tree. */
export function progress(state: OpeningState, lines: Line[]): { learned: number; total: number } {
  const keys = myKeys(lines);
  return { learned: keys.filter((k) => isLearned(state.positions[k])).length, total: keys.length };
}

export type Mastery = 'new' | 'learning' | 'shaky' | 'mastered';

/** A position is shaky when it fell back after being learned, or was right once but is overdue by a day. */
export function isShaky(s: Schedule, now: number): boolean {
  if (s.box <= 1 && (s.best ?? s.box) >= 2) return true;
  return s.box >= 1 && s.dueAt + DAY <= now;
}

/**
 * new: never learned. shaky: one of my positions fell back or is overdue. mastered: all my
 * positions in box 3 or higher. learning: everything in between.
 */
export function lineMastery(state: OpeningState, treeId: string, line: Line, now: number): Mastery {
  if (!isLineLearned(state, treeId, line)) return 'new';
  const sched = myKeys([line]).map((k) => state.positions[k]);
  if (sched.some((s) => s && isShaky(s, now))) return 'shaky';
  if (sched.every((s) => s && s.box >= MASTERED_BOX)) return 'mastered';
  return 'learning';
}

export interface OpeningMastery {
  new: number;
  learning: number;
  shaky: number;
  mastered: number;
  total: number;
  /** Due positions of the learned lines. */
  due: number;
}

export function openingMastery(state: OpeningState, treeId: string, lines: Line[], now: number): OpeningMastery {
  const out: OpeningMastery = { new: 0, learning: 0, shaky: 0, mastered: 0, total: lines.length, due: 0 };
  for (const l of lines) out[lineMastery(state, treeId, l, now)]++;
  out.due = dueKeys(state, myKeys(learnedLines(state, treeId, lines)), now).length;
  return out;
}

/** Ids of openings with at least one learned line or scheduled position. */
export function startedIds(state: OpeningState): string[] {
  const ids = new Set(Object.keys(state.learned).filter((id) => (state.learned[id] ?? []).length > 0));
  for (const k of Object.keys(state.positions)) ids.add(treeOf(k));
  return [...ids];
}

/** Text of the Openings tile: the opening in progress and its progress, if any. */
export async function openingSummary(repo: Pick<Repo, 'getTrain'>): Promise<string | null> {
  try {
    const idx = await loadIndex().catch(() => null);
    const s = await loadOpeningState(repo, idx?.map((e) => e.id));
    if (!s.current) return null;
    const tree = await loadTree(s.current);
    if (!tree) return null;
    const p = progress(s, enumerateLines(tree));
    if (p.total === 0) return null;
    return `${tree.name} · ${p.learned}/${p.total}`;
  } catch {
    return null;
  }
}
