import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Color } from '../../shared/types';
import { KIND_BADGE, lineName, type Line } from '../../train/openingTree';
import { nextToLearn, pickDue, pickPlayout, pickTraps, pickWeakest, type DrillMode } from '../../train/openingDrill';
import { gradeFirstTry, isLineLearned, learnedLines, markLearned, newLeft } from '../../train/openingState';
import { applyUci } from '../../train/puzzleRules';
import type { OpeningState, OpeningTree } from '../../train/types';
import { BackIcon, SoundIcon } from '../review/icons';
import { ReviewBoard, type BoardMove } from '../review/ReviewBoard';
import { isMuted, playSound, setMuted, soundForSan } from '../sound';

export interface RunEntry {
  tree: OpeningTree;
  lines: Line[];
}

type Phase = 'watch' | 'play' | 'wrong' | 'done' | 'idle';

interface View {
  entry: RunEntry | null;
  line: Line | null;
  /** This line is new: watch it, play it with hints, then it is learned. */
  learn: boolean;
  /** Index of the next move of the line. */
  i: number;
  fen: string;
  lastMove: { from: string; to: string } | null;
  arrow: string | null;
  tone: 'normal' | 'wrong' | 'right';
  phase: Phase;
  /** First tries answered right / wrong in this line. */
  right: number;
  wrong: number;
}

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const EMPTY: View = { entry: null, line: null, learn: false, i: 0, fen: START_FEN, lastMove: null, arrow: null, tone: 'normal', phase: 'idle', right: 0, wrong: 0 };
const OPP_MS = 450;
const WRONG_MS = 350;

const sq = (uci: string) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4) });
/** Time to read a move while watching: longer when it has a note. */
const watchMs = (note?: string) => (note ? Math.min(5200, 1400 + note.length * 28) : 900);
/** "3.Bc4" or "3...Bc5" for the move at this index of a line from the start position. */
const moveLabel = (i: number, san: string) => `${Math.floor(i / 2) + 1}${i % 2 === 0 ? '.' : '...'}${san}`;

/** What the card says right after the opponent's twist move in a trick line. */
const ALERT: Record<'trap' | 'punish' | 'avoid', { key: string; text: string; watch: string }> = {
  trap: { key: 'trap', text: 'They fell for the trap! Find the win.', watch: 'They fall for the trap.' },
  punish: { key: 'mistake', text: 'Mistake! Find the punishment.', watch: 'A mistake. Watch the punishment.' },
  avoid: { key: 'avoid', text: 'Careful, this is a trap. Find the safe move.', watch: 'Careful, this is a trap.' },
};

export type RunMode = DrillMode;

export interface OpeningRunProps {
  mode: RunMode;
  entries: RunEntry[];
  initial: OpeningState;
  /** Line mode: the line to play (learned → practice, new → learn). */
  lineId?: string;
  onSave(s: OpeningState): void;
  onExit(): void;
  /** Continue freely from the line's final position, with analysis. */
  onPlay?(fen: string, side: Color): void;
  now?: () => number;
  rand?: () => number;
}

/** One line at a time: watch it when new, then play my side of it; the opponent's moves play themselves. */
export function OpeningRun({ mode, entries, initial, lineId, onSave, onExit, onPlay, now = Date.now, rand = Math.random }: OpeningRunProps) {
  const [v, setV] = useState<View>(EMPTY);
  const [muted, setMutedState] = useState(isMuted());
  const st = useRef<OpeningState>(initial);
  const token = useRef(0);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);
  const alive = useRef(true);
  const vRef = useRef(v);
  vRef.current = v;
  /** Positions tried in this line (only the first try counts). */
  const tried = useRef<Set<string>>(new Set());
  /** Lines played in this run (traps and weakest go round all of them). */
  const played = useRef<Set<string>>(new Set());
  const lastLine = useRef<string | undefined>(undefined);

  const later = useCallback((ms: number, fn: () => void) => {
    const t = token.current;
    timers.current.push(
      window.setTimeout(() => {
        if (t === token.current && alive.current) fn();
      }, ms),
    );
  }, []);
  const clearTimers = useCallback(() => {
    token.current++;
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
    busy.current = false;
  }, []);

  const save = useCallback(
    (s: OpeningState) => {
      st.current = s;
      onSave(s);
    },
    [onSave],
  );

  /** From move `i` on: the opponent's moves play themselves, my move waits. */
  const advance = useCallback(
    (entry: RunEntry, line: Line, i: number, learn: boolean) => {
      const m = line.moves[i];
      if (!m) {
        if (learn) save(markLearned(st.current, entry.tree.id, line, now()));
        lastLine.current = line.id;
        played.current.add(line.id);
        busy.current = false;
        setV((c) => ({ ...c, phase: 'done', arrow: null, tone: 'right' }));
        return;
      }
      if (m.mine) {
        busy.current = false;
        setV((c) => ({ ...c, i, phase: 'play', tone: 'normal' }));
        return;
      }
      busy.current = true;
      later(OPP_MS, () => {
        playSound(soundForSan(m.san));
        setV((c) => ({ ...c, i: i + 1, fen: m.fenAfter, lastMove: sq(m.uci), tone: 'normal' }));
        advance(entry, line, i + 1, learn);
      });
    },
    [later, now, save],
  );

  /** Watch mode: shows the move at `i`, then waits long enough to read its note. */
  const watchStep = useCallback(
    (entry: RunEntry, line: Line, i: number, delay: number) => {
      later(delay, () => {
        const m = line.moves[i];
        if (!m) {
          setV({ ...EMPTY, entry, line, learn: true, phase: 'play' });
          advance(entry, line, 0, true);
          return;
        }
        playSound(soundForSan(m.san));
        setV((c) => ({ ...c, i: i + 1, fen: m.fenAfter, lastMove: sq(m.uci) }));
        watchStep(entry, line, i + 1, i + 1 >= line.moves.length ? 1400 : watchMs(m.note));
      });
    },
    [advance, later],
  );

  const begin = useCallback(
    (entry: RunEntry, line: Line, learn: boolean) => {
      clearTimers();
      tried.current = new Set();
      const base = { ...EMPTY, entry, line, learn };
      if (learn) {
        setV({ ...base, phase: 'watch' });
        watchStep(entry, line, 0, 1200);
      } else {
        setV({ ...base, phase: 'play' });
        advance(entry, line, 0, false);
      }
    },
    [advance, clearTimers, watchStep],
  );

  /** The next line to work on, or null. */
  const choose = useCallback((): { entry: RunEntry; line: Line; learn: boolean } | null => {
    const s = st.current;
    const t = now();
    const e = entries[0];
    switch (mode) {
      case 'learn': {
        if (!e || newLeft(s, t) <= 0) return null;
        const line = nextToLearn(s, e.tree.id, e.lines);
        return line ? { entry: e, line, learn: true } : null;
      }
      case 'line': {
        const line = e?.lines.find((l) => l.id === lineId);
        if (!e || !line) return null;
        return { entry: e, line, learn: !isLineLearned(s, e.tree.id, line) };
      }
      case 'traps': {
        if (!e) return null;
        const p = pickTraps(s, e.tree.id, e.lines, t, played.current, newLeft(s, t) > 0, lastLine.current);
        return p ? { entry: e, ...p } : null;
      }
      case 'weakest': {
        const line = e ? pickWeakest(s, e.tree.id, e.lines, played.current, lastLine.current) : null;
        return e && line ? { entry: e, line, learn: false } : null;
      }
      case 'playout': {
        const line = e ? pickPlayout(learnedLines(s, e.tree.id, e.lines), rand) : null;
        return e && line ? { entry: e, line, learn: false } : null;
      }
      case 'practise': {
        let best: { entry: RunEntry; line: Line; due: number } | null = null;
        for (const x of entries) {
          const c = pickDue(learnedLines(s, x.tree.id, x.lines), s, t, lastLine.current);
          if (c && (!best || c.due > best.due)) best = { entry: x, line: c.line, due: c.due };
        }
        return best ? { entry: best.entry, line: best.line, learn: false } : null;
      }
    }
  }, [entries, lineId, mode, now, rand]);

  const next = useCallback(() => {
    // Traps and weakest go round every line once; the round starts again when all were played.
    const c = choose();
    if (!c) {
      clearTimers();
      setV({ ...EMPTY, phase: 'idle' });
      return;
    }
    if (played.current.has(c.line.id)) played.current = new Set();
    begin(c.entry, c.line, c.learn);
  }, [begin, choose, clearTimers]);

  useEffect(() => {
    alive.current = true;
    next();
    return () => {
      alive.current = false;
      clearTimers();
    };
    // Started once per mount; later lines start from the buttons.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The first try at one of my positions: counted, and graded outside learning. */
  const firstTry = (key: string, correct: boolean) => {
    if (tried.current.has(key)) return;
    tried.current.add(key);
    const cur = vRef.current;
    if (!cur.learn) save(gradeFirstTry(st.current, key, correct, now()));
    setV((c) => ({ ...c, right: c.right + (correct ? 1 : 0), wrong: c.wrong + (correct ? 0 : 1) }));
  };

  const onMove = useCallback(
    (bm: BoardMove) => {
      const cur = vRef.current;
      if (busy.current || cur.phase !== 'play' || !cur.line || !cur.entry) return;
      const m = cur.line.moves[cur.i];
      if (!m || !m.mine) return;
      const uci = bm.from + bm.to + (bm.promotion ?? '');
      const { entry, line, i, learn } = cur;
      if (uci === m.uci) {
        firstTry(m.key, true);
        playSound(soundForSan(m.san));
        busy.current = true;
        setV((c) => ({ ...c, i: i + 1, fen: m.fenAfter, lastMove: sq(m.uci), arrow: null, tone: 'right' }));
        advance(entry, line, i + 1, learn);
        return;
      }
      const wrong = applyUci(cur.fen, uci);
      if (!wrong) return;
      firstTry(m.key, false);
      busy.current = true;
      playSound(soundForSan(wrong.san));
      setV((c) => ({ ...c, fen: wrong.fen, lastMove: sq(wrong.uci), arrow: null, tone: 'wrong' }));
      later(WRONG_MS, () => {
        busy.current = false;
        setV((c) => ({ ...c, phase: 'wrong' }));
      });
    },
    // firstTry reads refs and props only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [advance, later],
  );

  /** Back to the position before the wrong move, optionally with the right move as an arrow. */
  const retry = (show: boolean) => {
    const cur = vRef.current;
    const m = cur.line?.moves[cur.i];
    if (!m || !cur.line || busy.current) return;
    const prev = cur.i > 0 ? cur.line.moves[cur.i - 1]! : null;
    if (show) firstTry(m.key, false);
    setV((c) => ({ ...c, phase: 'play', fen: m.fenBefore, lastMove: prev ? sq(prev.uci) : null, tone: 'normal', arrow: show ? m.uci : null }));
  };

  const showMove = () => {
    const cur = vRef.current;
    const m = cur.line?.moves[cur.i];
    if (!m || !m.mine || busy.current) return;
    if (cur.phase === 'wrong') return retry(true);
    if (cur.phase !== 'play') return;
    firstTry(m.key, false);
    setV((c) => ({ ...c, arrow: m.uci }));
  };

  /** Watch mode: show the next move now. */
  const step = () => {
    const cur = vRef.current;
    if (cur.phase !== 'watch' || !cur.entry || !cur.line) return;
    clearTimers();
    watchStep(cur.entry, cur.line, cur.i, 0);
  };
  const skipWatch = () => {
    const cur = vRef.current;
    if (cur.phase !== 'watch' || !cur.entry || !cur.line) return;
    clearTimers();
    setV({ ...EMPTY, entry: cur.entry, line: cur.line, learn: true, phase: 'play' });
    advance(cur.entry, cur.line, 0, true);
  };
  const again = () => {
    const cur = vRef.current;
    if (cur.entry && cur.line) begin(cur.entry, cur.line, false);
  };

  const toggleMute = () => {
    setMuted(!muted);
    setMutedState(!muted);
  };

  const tree = v.entry?.tree ?? entries[0]?.tree;
  const color = tree?.color ?? 'white';
  const line = v.line;
  const interactive = v.phase === 'play' && !!line?.moves[v.i]?.mine;
  const lastMove = useMemo(() => v.lastMove, [v.lastMove]);
  const expected = line?.moves[v.i]?.uci ?? '';
  const bookName = useMemo(() => (line ? lineName({ ...line, moves: line.moves.slice(0, v.i) }) ?? '' : ''), [line, v.i]);
  /** Notes of the last two moves played (my move and the reply), oldest first. */
  const notes = useMemo(() => {
    if (!line) return [];
    const out: { label: string; note: string }[] = [];
    for (let k = Math.max(0, v.i - 2); k < v.i; k++) {
      const m = line.moves[k]!;
      if (m.note) out.push({ label: moveLabel(k, m.san), note: m.note });
    }
    return v.phase === 'watch' ? out.slice(-1) : out;
  }, [line, v.i, v.phase]);
  const alert = line && line.twist !== undefined && line.kind !== 'main' && line.kind !== 'side' && v.i === line.twist + 1 && v.phase !== 'done' ? ALERT[line.kind] : null;
  const canNext = mode !== 'line' && (v.phase === 'done' || v.phase === 'idle') && choose() !== null;

  const idleText = (() => {
    switch (mode) {
      case 'learn':
        return newLeft(st.current, now()) <= 0 ? 'That is enough new lines for today. Come back tomorrow.' : 'You have learned every line of this opening.';
      case 'traps':
        return newLeft(st.current, now()) <= 0 ? 'That is enough new lines for today. Come back tomorrow.' : 'This opening has no traps yet.';
      case 'practise':
        return 'Nothing to practise right now. Come back later or learn a new line.';
      default:
        return 'Learn a line first.';
    }
  })();

  const heading =
    v.phase === 'watch' ? 'Watch the line' : v.phase === 'done' ? (v.learn ? 'Line learned' : 'Line done') : v.learn && v.phase !== 'idle' ? 'Now you play' : `${color === 'white' ? 'White' : 'Black'} to move`;

  const noteList = notes.length > 0 && (
    <div className="tr-notes" data-testid="opening-notes">
      {notes.map((n) => (
        <p key={n.label} className="rv-text tr-note">
          <b className="tr-note-move">{n.label}</b> {n.note}
        </p>
      ))}
    </div>
  );

  return (
    <div
      className="rv tr tr-play"
      data-testid="opening-run"
      data-mode={mode}
      data-phase={v.phase}
      data-fen={v.fen}
      data-orientation={color}
      data-expected={interactive ? expected : ''}
      data-line={line?.id ?? ''}
      data-kind={line?.kind ?? ''}
      data-alert={alert?.key ?? ''}
      data-opening={tree?.id ?? ''}
    >
      <header className="rv-header">
        <div className="rv-header-row">
          <button type="button" className="kz-icon-btn rv-back" onClick={onExit} aria-label="Back" data-testid="opening-run-back">
            <BackIcon />
          </button>
          <h1 className="rv-heading">{tree?.name ?? 'Openings'}</h1>
          <button type="button" className="kz-icon-btn" onClick={toggleMute} aria-label={muted ? 'Turn sounds on' : 'Turn sounds off'} aria-pressed={muted} data-testid="mute">
            <SoundIcon muted={muted} />
          </button>
        </div>
      </header>

      <div className="rv-stage">
        <div className="tr-bar">
          <span className="tr-side" data-testid="opening-heading">{heading}</span>
          {line && (
            <span className="tr-linehead">
              <span className={`tr-kind is-${line.kind}`} data-testid="opening-kind">{KIND_BADGE[line.kind]}</span>
              <span className="tr-opname" data-testid="opening-name-now" title={line.name}>{line.name}</span>
            </span>
          )}
        </div>
        <div className="rv-board-row">
          {line ? (
            <ReviewBoard fen={v.fen} orientation={color} lastMove={lastMove} badge={null} arrowUci={v.arrow} tone={v.tone} interactive={interactive} onMove={onMove} />
          ) : (
            <div className="rv-board tr-board-empty" aria-hidden="true" />
          )}
        </div>
      </div>

      <div className="rv-side">
        <div className="rv-panel">
          {v.phase === 'watch' && (
            <section className="rv-card tr-card" data-testid="opening-card">
              {alert && <p className={`tr-alert is-${line?.kind}`}>{alert.watch}</p>}
              {noteList || <p className="rv-text">{v.i === 0 ? tree?.idea : 'Watch the moves.'}</p>}
              <div className="rv-actions">
                <button type="button" className="kz-btn kz-btn-quiet rv-action" onClick={step} data-testid="opening-step">Next move</button>
                <button type="button" className="kz-btn kz-btn-quiet rv-action" onClick={skipWatch} data-testid="opening-skip">Skip</button>
              </div>
            </section>
          )}
          {v.phase === 'play' && (
            <section className={`rv-card tr-card${alert ? ` has-alert is-${line?.kind}` : ''}`} data-testid="opening-card">
              {alert && <p className={`tr-alert is-${line?.kind}`} data-testid="opening-alert">{alert.text}</p>}
              {noteList}
              {!alert && !notes.length && <p className="rv-text">{v.learn ? 'Play the moves you just saw.' : 'Play your repertoire move.'}</p>}
              <div className="rv-actions">
                <button type="button" className="kz-btn kz-btn-quiet rv-action" onClick={showMove} data-testid="opening-show">Show move</button>
              </div>
            </section>
          )}
          {v.phase === 'wrong' && (
            <section className="rv-card tr-card is-retry" data-testid="opening-card">
              <p className="rv-text">Not your repertoire move.</p>
              <div className="rv-actions">
                <button type="button" className="kz-btn kz-btn-primary rv-action" onClick={() => retry(false)} data-testid="opening-retry">Try again</button>
                <button type="button" className="kz-btn kz-btn-quiet rv-action" onClick={showMove} data-testid="opening-show">Show move</button>
              </div>
            </section>
          )}
          {v.phase === 'done' && (
            <section className="rv-card tr-card" data-testid="opening-result">
              {bookName && <p className="rv-text rv-muted" data-testid="opening-line-name">{bookName}</p>}
              {noteList}
              <p className="rv-text tr-result">
                {v.learn
                  ? 'Well done. It will come back for practice.'
                  : v.wrong === 0
                    ? `All ${v.right} right.`
                    : `${v.right} right, ${v.wrong} to repeat.`}
              </p>
              <div className="rv-actions">
                {canNext && (
                  <button type="button" className="kz-btn kz-btn-primary rv-action" onClick={next} data-testid="opening-next">
                    {mode === 'learn' ? 'Next line' : 'Next'}
                  </button>
                )}
                {mode === 'line' && (
                  <button type="button" className="kz-btn kz-btn-primary rv-action" onClick={again} data-testid="opening-again">Again</button>
                )}
                {onPlay && (
                  <button type="button" className="kz-btn kz-btn-quiet rv-action" onClick={() => onPlay(v.fen, color)} data-testid="opening-play-on">Play on</button>
                )}
                <button type="button" className="kz-btn kz-btn-quiet rv-action" onClick={onExit} data-testid="opening-done">Done</button>
              </div>
            </section>
          )}
          {v.phase === 'idle' && (
            <section className="rv-card tr-card" data-testid="opening-idle">
              <p className="rv-text">{idleText}</p>
              <div className="rv-actions">
                <button type="button" className="kz-btn kz-btn-primary rv-action" onClick={onExit} data-testid="opening-done">Done</button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
