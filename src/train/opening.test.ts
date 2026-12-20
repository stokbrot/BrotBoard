import { describe, expect, it } from 'vitest';
import { mergeOpening } from '../../scripts/opening-merge';
import { checkOpening, type OpeningSource } from '../../scripts/openings/format';
import { learningOrder, nextToLearn, pickDue, pickPlayout, pickTraps, pickWeakest } from './openingDrill';
import { dueKeys, freshOpeningState, gradeFirstTry, gradePosition, isLineLearned, lineMastery, markLearned, newLeft, openingMastery, progress, sanitize } from './openingState';
import { enumerateLines, myKeys, positionKey, type Line } from './openingTree';
import { BOX_DAYS, dayKey, grade, isDue, MAX_NEW_PER_DAY, newSchedule } from './schedule';
import type { OpeningState, OpeningTree, Schedule } from './types';

const DAY = 86_400_000;
const NOW = new Date(2026, 5, 10, 12).getTime();

/** A small source in the real format: main, side, trap, punish and avoid lines. */
const SRC: OpeningSource = {
  id: 't',
  name: 'Test Opening',
  color: 'white',
  group: '1.e4',
  idea: 'Test idea.',
  keyIdeas: ['One.', 'Two.', 'Three.'],
  lines: [
    { kind: 'main', name: 'Main', moves: '1.e4 {Centre.} e5 2.Nf3 {Attacks e5.} Nc6 3.Bc4 Bc5 4.c3' },
    { kind: 'side', name: 'Two Knights', weight: 20, moves: '1.e4 e5 2.Nf3 {Another note.} Nc6 3.Bc4 Nf6 4.d3' },
    { kind: 'trap', name: 'Bad knight', weight: 5, moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 {A mistake.} 4.Nxe5 {Wins a pawn.} Qg5 5.Nxf7' },
    { kind: 'punish', name: 'Early queen', weight: 5, moves: '1.e4 e5 2.Nf3 Qf6 {Blocks the knight.} 3.Nc3' },
    { kind: 'avoid', name: 'Careful', weight: 5, moves: '1.e4 c5 {Sicilian.} 2.Nf3 d6 3.d4' },
  ],
};

function buildTree(src: OpeningSource = SRC): { tree: OpeningTree; warnings: string[] } {
  const c = checkOpening(src);
  expect(c.problems).toEqual([]);
  const m = mergeOpening(src, c.lines, (fen) => (fen.includes('2B1P3') ? 'Italian Game' : undefined));
  return { tree: m.tree, warnings: m.warnings };
}

const { tree } = buildTree();
const lines = enumerateLines(tree);
const [main, side, trap, punish, avoid] = lines as [Line, Line, Line, Line, Line];

/** Puts every position of the lines in a box. */
function withBoxes(s: OpeningState, ls: Line[], box: Schedule['box'], now = NOW, best?: number): OpeningState {
  const positions = { ...s.positions };
  for (const k of myKeys(ls)) positions[k] = { box, dueAt: now + BOX_DAYS[box] * DAY, seen: 1, best: best ?? box };
  return { ...s, positions };
}

describe('schedule', () => {
  it('moves up one box when right and drops to 0 when wrong, remembering the best box', () => {
    let s = newSchedule(NOW);
    s = grade(s, true, NOW);
    expect(s.box).toBe(1);
    expect(s.dueAt).toBe(NOW + BOX_DAYS[1] * DAY);
    s = grade(s, true, NOW);
    expect(s.box).toBe(2);
    s = grade(s, false, NOW);
    expect(s.box).toBe(0);
    expect(s.best).toBe(2);
    expect(isDue(s, NOW)).toBe(true);
  });
  it('stops at box 5', () => {
    let s: Schedule = { box: 5, dueAt: 0, seen: 0 };
    s = grade(s, true, NOW);
    expect(s.box).toBe(5);
    expect(s.dueAt).toBe(NOW + 60 * DAY);
  });
  it('dayKey is a local date', () => expect(dayKey(NOW)).toBe('2026-06-10'));
});

describe('merge (build)', () => {
  it('keeps every line with its kind, name, weight and a stable id', () => {
    expect(tree.lines.map((l) => [l.kind, l.name, l.weight])).toEqual([
      ['main', 'Main', 50],
      ['side', 'Two Knights', 20],
      ['trap', 'Bad knight', 5],
      ['punish', 'Early queen', 5],
      ['avoid', 'Careful', 5],
    ]);
    expect(tree.lines[0]!.moves.slice(0, 3)).toEqual(['e2e4', 'e7e5', 'g1f3']);
    expect(buildTree().tree.lines[2]!.id).toBe(tree.lines[2]!.id);
    expect(tree.group).toBe('1.e4');
  });
  it('merges shared moves into one node and puts notes on the move just played', () => {
    expect(tree.root.map((n) => n.san)).toEqual(['e4']);
    expect(tree.root[0]!.note).toBe('Centre.');
    const afterE4 = tree.root[0]!.children;
    expect(afterE4.map((n) => n.san)).toEqual(['e5', 'c5']);
    expect(afterE4[1]!.note).toBe('Sicilian.');
    const nf3 = afterE4[0]!.children[0]!;
    expect(nf3.note).toBe('Attacks e5.');
    expect(nf3.children.map((n) => n.san)).toEqual(['Nc6', 'Qf6']);
    expect(nf3.children[0]!.children[0]!.name).toBe('Italian Game');
  });
  it('keeps the first of two different notes and warns', () => {
    expect(buildTree().warnings.some((w) => w.includes('different note for Nf3'))).toBe(true);
  });
  it('leaves out a second line with the same moves', () => {
    const src = { ...SRC, lines: [...SRC.lines, { kind: 'side' as const, name: 'Copy', moves: SRC.lines[1]!.moves }] };
    const c = checkOpening(src);
    expect(c.warnings.some((w) => w.includes('same moves'))).toBe(true);
    const m = mergeOpening(src, c.lines);
    expect(m.tree.lines).toHaveLength(5);
    expect(m.ends).toHaveLength(3);
    // My moves in trick lines are allowed a bigger loss, unless the move is also in a main or side line.
    const nf3 = m.checks.find((x) => x.san === 'Nf3')!;
    expect(nf3.maxLoss).toBe(0.05);
    expect(m.checks.find((x) => x.san === 'Nxf7')!.maxLoss).toBe(0.15);
    // The trunk every line shares (here 1.e4) defines the opening: only a real mistake fails there.
    expect(m.checks.find((x) => x.san === 'e4')!.maxLoss).toBe(0.15);
  });
});

describe('lines', () => {
  it('come in file order with notes, my moves and kinds', () => {
    expect(lines.map((l) => l.kind)).toEqual(['main', 'side', 'trap', 'punish', 'avoid']);
    expect(main.moves.map((m) => m.mine)).toEqual([true, false, true, false, true, false, true]);
    expect(main.moves[2]!.note).toBe('Attacks e5.');
    expect(main.id).toBe(tree.lines[0]!.id);
  });
  it('mark where a trick line leaves the repertoire (the opponent move)', () => {
    expect(main.twist).toBeUndefined();
    expect(trap.moves[trap.twist!]!.san).toBe('Nd4');
    expect(punish.moves[punish.twist!]!.san).toBe('Qf6');
    expect(avoid.moves[avoid.twist!]!.san).toBe('c5');
  });
  it('share the key of a shared position, and keys differ between trees', () => {
    expect(main.moves[0]!.key).toBe(side.moves[0]!.key);
    expect(positionKey('x', main.moves[0]!.fenBefore)).not.toBe(main.moves[0]!.key);
    expect(myKeys([main, side])).toHaveLength(5);
  });
  it('skip an unreadable line instead of throwing, and read old files without a line list', () => {
    const broken: OpeningTree = { ...tree, lines: [{ id: 'x', kind: 'main', name: 'x', weight: 50, moves: ['e2e5'] }, ...tree.lines] };
    expect(enumerateLines(broken)).toHaveLength(5);
    const old = { ...tree, lines: undefined } as unknown as OpeningTree;
    expect(enumerateLines(old).length).toBeGreaterThan(0);
  });
});

describe('state', () => {
  it('learning a line schedules my positions once and counts a new line per day', () => {
    let s = freshOpeningState();
    expect(newLeft(s, NOW)).toBe(MAX_NEW_PER_DAY);
    s = markLearned(s, 't', main, NOW);
    expect(Object.keys(s.positions)).toHaveLength(4);
    expect(newLeft(s, NOW)).toBe(MAX_NEW_PER_DAY - 1);
    s = markLearned(s, 't', main, NOW); // again: not a new line
    expect(newLeft(s, NOW)).toBe(MAX_NEW_PER_DAY - 1);
    s = markLearned(s, 't', side, NOW);
    expect(Object.keys(s.positions)).toHaveLength(5);
    expect(newLeft(s, NOW + DAY)).toBe(MAX_NEW_PER_DAY);
  });
  it('a line whose positions are all scheduled through other lines counts as learned', () => {
    const s = withBoxes(freshOpeningState(), [main, side], 1);
    expect(isLineLearned(s, 't', side)).toBe(true);
    expect(isLineLearned(s, 't', trap)).toBe(false);
  });
  it('progress counts boxes of 2 and up', () => {
    let s = markLearned(freshOpeningState(), 't', main, NOW);
    expect(progress(s, [main])).toEqual({ learned: 0, total: 4 });
    const k = main.moves[0]!.key;
    s = gradePosition(gradePosition(s, k, true, NOW), k, true, NOW);
    expect(progress(s, [main])).toEqual({ learned: 1, total: 4 });
    expect(dueKeys(s, [k], NOW)).toEqual([]);
    expect(dueKeys(s, [k], NOW + 4 * DAY)).toEqual([k]);
  });
  it('first try: wrong always drops, right moves up only when due, unknown positions stay out', () => {
    let s = withBoxes(freshOpeningState(), [main], 2);
    const k = main.moves[0]!.key;
    expect(gradeFirstTry(s, k, true, NOW)).toBe(s);
    expect(gradeFirstTry(s, k, true, NOW + 3 * DAY).positions[k]!.box).toBe(3);
    s = gradeFirstTry(s, k, false, NOW);
    expect(s.positions[k]!.box).toBe(0);
    const unknown = trap.moves[trap.moves.length - 1]!.key;
    expect(gradeFirstTry(s, unknown, false, NOW)).toBe(s);
  });
  it('sanitize drops state of openings that no longer exist and repairs bad entries', () => {
    const k = main.moves[0]!.key;
    const stored = {
      current: 'trap-legal',
      positions: { [k]: { box: 2, dueAt: NOW, seen: 3 }, 'trap-legal:abc': { box: 1, dueAt: NOW, seen: 1 }, 't:bad': { box: 9, dueAt: NOW, seen: 1 } },
      learned: { t: ['a', 3], 'trap-legal': ['b'] },
      newToday: { day: 'x', count: NaN },
    } as unknown as OpeningState;
    const s = sanitize(stored, ['t']);
    expect(Object.keys(s.positions)).toEqual([k]);
    expect(s.positions[k]!.best).toBe(2);
    expect(s.learned).toEqual({ t: ['a'] });
    expect(s.current).toBeUndefined();
    expect(s.newToday).toEqual({ day: '', count: 0 });
    expect(sanitize(stored).current).toBe('trap-legal');
  });
});

describe('mastery', () => {
  it('new → learning → mastered, shaky after a fall or when overdue', () => {
    let s = freshOpeningState();
    expect(lineMastery(s, 't', main, NOW)).toBe('new');
    s = markLearned(s, 't', main, NOW);
    expect(lineMastery(s, 't', main, NOW)).toBe('learning');
    s = withBoxes(s, [main], 3);
    expect(lineMastery(s, 't', main, NOW)).toBe('mastered');
    // One position fell back to box 1 after being in box 3.
    const k = main.moves[2]!.key;
    s = { ...s, positions: { ...s.positions, [k]: { box: 1, dueAt: NOW + DAY, seen: 4, best: 3 } } };
    expect(lineMastery(s, 't', main, NOW)).toBe('shaky');
    // Overdue by more than a day.
    const late = withBoxes(markLearned(freshOpeningState(), 't', main, NOW), [main], 3);
    expect(lineMastery(late, 't', main, NOW + 9 * DAY)).toBe('shaky');
    // Just learned and not practised yet is still "learning", not shaky.
    expect(lineMastery(markLearned(freshOpeningState(), 't', main, NOW), 't', main, NOW + 3 * DAY)).toBe('learning');
  });
  it('sums up an opening', () => {
    let s = markLearned(freshOpeningState(), 't', main, NOW);
    s = withBoxes(s, [main], 3);
    s = markLearned(s, 't', trap, NOW);
    const m = openingMastery(s, 't', lines, NOW);
    expect(m).toMatchObject({ mastered: 1, learning: 1, new: 3, shaky: 0, total: 5 });
    expect(m.due).toBe(2); // the two positions only the trap has, box 0
  });
});

describe('drill pickers', () => {
  it('learn: main lines first, then side lines, then trick lines, skipping learned ones', () => {
    const mixed = [trap, main, avoid, side];
    expect(learningOrder(mixed).map((l) => l.kind)).toEqual(['main', 'side', 'trap', 'avoid']);
    let s = freshOpeningState();
    expect(nextToLearn(s, 't', mixed)?.id).toBe(main.id);
    s = markLearned(s, 't', main, NOW);
    expect(nextToLearn(s, 't', mixed)?.id).toBe(side.id);
    s = markLearned(markLearned(markLearned(s, 't', side, NOW), 't', trap, NOW), 't', avoid, NOW);
    expect(nextToLearn(s, 't', mixed)).toBeNull();
  });
  it('practise: the line with most due positions, avoiding the last one', () => {
    let s = markLearned(markLearned(freshOpeningState(), 't', main, NOW), 't', side, NOW);
    expect(pickDue([main, side], s, NOW)?.line.id).toBe(main.id);
    expect(pickDue([main, side], s, NOW, main.id)?.line.id).toBe(side.id);
    s = withBoxes(s, [main, side], 2);
    expect(pickDue([main, side], s, NOW)).toBeNull();
  });
  it('traps: only trick lines, learned ones first, new ones only when allowed', () => {
    let s = markLearned(freshOpeningState(), 't', main, NOW);
    expect(pickTraps(s, 't', lines, NOW, new Set(), false)).toBeNull();
    expect(pickTraps(s, 't', lines, NOW, new Set(), true)).toEqual({ line: trap, learn: true });
    s = markLearned(s, 't', punish, NOW);
    expect(pickTraps(s, 't', lines, NOW, new Set(), true)).toEqual({ line: punish, learn: false });
    expect(pickTraps(s, 't', lines, NOW, new Set([punish.id]), true)).toEqual({ line: trap, learn: true });
    // Round over and nothing new allowed: the learned one again, due or not.
    s = withBoxes(s, [punish], 4);
    expect(pickTraps(s, 't', lines, NOW, new Set([punish.id]), false, punish.id)?.line.id).toBe(punish.id);
  });
  it('weakest: the learned line with the lowest boxes', () => {
    let s = markLearned(markLearned(freshOpeningState(), 't', main, NOW), 't', side, NOW);
    s = withBoxes(s, [main], 4);
    const k = side.moves[side.moves.length - 1]!.key;
    s = { ...s, positions: { ...s.positions, [k]: { box: 0, dueAt: NOW, seen: 2, best: 2 } } };
    expect(pickWeakest(s, 't', lines, new Set())?.id).toBe(side.id);
    expect(pickWeakest(s, 't', lines, new Set([side.id]))?.id).toBe(main.id);
    expect(pickWeakest(freshOpeningState(), 't', lines, new Set())).toBeNull();
  });
  it('play it out: replies drawn by the weights of the lines below, ending at a leaf', () => {
    // After 1.e4: e5 carries main+side+trap+punish = 50+20+5+5 = 80, c5 carries 5 (avoid).
    expect(pickPlayout(lines, () => 0.99)?.id).toBe(avoid.id);
    // At 2...: Nc6 (main, side, trap = 75) vs Qf6 (punish = 5) → low numbers pick Nc6; then 3...Bc5 (50 of 75).
    expect(pickPlayout(lines, () => 0)?.id).toBe(main.id);
    const counts = new Map<string, number>();
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 2000; i++) {
      const l = pickPlayout(lines, rand)!;
      counts.set(l.name, (counts.get(l.name) ?? 0) + 1);
    }
    expect(counts.get('Main')!).toBeGreaterThan(counts.get('Two Knights')!);
    expect(counts.get('Two Knights')!).toBeGreaterThan(counts.get('Careful')!);
    expect(pickPlayout([], rand)).toBeNull();
  });
});
