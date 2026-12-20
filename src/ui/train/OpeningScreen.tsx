import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getRepo } from '../../data/repo';
import { loadIndex, loadTree, type OpeningIndexEntry } from '../../train/openingSource';
import { freshOpeningState, learnedLines, lineMastery, loadOpeningState, newLeft, OPENING_KEY, openingMastery, startedIds, type Mastery, type OpeningMastery } from '../../train/openingState';
import { enumerateLines, isTrick, KIND_ORDER, KIND_TITLE, type Line } from '../../train/openingTree';
import type { Color } from '../../shared/types';
import type { OpeningState, OpeningTree } from '../../train/types';
import { BackIcon } from '../review/icons';
import { OpeningRun, type RunEntry, type RunMode } from './OpeningRun';

type View = { kind: 'list' } | { kind: 'detail'; id: string } | { kind: 'run'; mode: RunMode; ids: string[]; lineId?: string; key: number };

const MASTERY_TEXT: Record<Mastery, string> = { new: 'New', learning: 'Learning', shaky: 'Needs work', mastered: 'Mastered' };

/** A thin bar: mastered, learning (and shaky), new. */
function MasteryBar({ m, total }: { m: Pick<OpeningMastery, 'mastered' | 'learning' | 'shaky'> | null; total: number }) {
  const pct = (n: number) => `${total ? (100 * n) / total : 0}%`;
  return (
    <span className="tr-mbar" aria-hidden="true">
      {m && (
        <>
          <span className="tr-mbar-part is-mastered" style={{ width: pct(m.mastered) }} />
          <span className="tr-mbar-part is-learning" style={{ width: pct(m.learning) }} />
          <span className="tr-mbar-part is-shaky" style={{ width: pct(m.shaky) }} />
        </>
      )}
    </span>
  );
}

/** Opening list (White / Black, by group) → one opening (drills and its lines) → a run. */
export function OpeningScreen({ onBack, onPlay, now = Date.now }: { onBack(): void; onPlay?(fen: string, side: Color): void; now?: () => number }) {
  const repo = useMemo(() => getRepo(), []);
  const [index, setIndex] = useState<OpeningIndexEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [st, setSt] = useState<OpeningState>(freshOpeningState());
  const [loaded, setLoaded] = useState(false);
  const [side, setSide] = useState<Color>('white');
  const [trees, setTrees] = useState<Record<string, RunEntry>>({});
  const [view, setView] = useState<View>({ kind: 'list' });
  const stRef = useRef(st);
  const runKey = useRef(0);

  const ensure = useCallback(async (id: string) => {
    const t: OpeningTree | null = await loadTree(id);
    if (!t) throw new Error(id);
    const entry = { tree: t, lines: enumerateLines(t) };
    setTrees((c) => (c[id] ? c : { ...c, [id]: entry }));
    return entry;
  }, []);

  useEffect(() => {
    let live = true;
    void (async () => {
      try {
        const idx = await loadIndex();
        const s = await loadOpeningState(repo, idx.map((e) => e.id));
        if (!live) return;
        stRef.current = s;
        setSt(s);
        setIndex(idx);
        const cur = idx.find((e) => e.id === s.current);
        if (cur) setSide(cur.color);
        setLoaded(true);
        // Started openings show their mastery and due count in the list.
        await Promise.all(startedIds(s).filter((id) => idx.some((e) => e.id === id)).map((id) => ensure(id).catch(() => null)));
      } catch {
        if (live) setError(true);
      }
    })();
    return () => {
      live = false;
    };
  }, [ensure, repo]);

  const chain = useRef<Promise<unknown>>(Promise.resolve());
  const onSave = useCallback(
    (s: OpeningState) => {
      stRef.current = s;
      setSt(s);
      // One write after the other, so an older state can never land last.
      chain.current = chain.current.then(() => repo.setTrain(OPENING_KEY, s)).catch(() => undefined);
    },
    [repo],
  );

  const open = async (id: string) => {
    try {
      await ensure(id);
      setError(false);
      setView({ kind: 'detail', id });
    } catch {
      setError(true);
    }
  };

  const run = async (mode: RunMode, ids: string[], lineId?: string) => {
    try {
      const ok = (await Promise.allSettled(ids.map((i) => ensure(i)))).flatMap((r, k) => (r.status === 'fulfilled' ? [ids[k]!] : []));
      if (!ok.length) throw new Error('none');
      setError(false);
      setView({ kind: 'run', mode, ids: ok, key: ++runKey.current, ...(lineId ? { lineId } : {}) });
    } catch {
      setError(true);
    }
  };

  const t0 = now();
  const masteryOf = (id: string): OpeningMastery | null => {
    const e = trees[id];
    return e ? openingMastery(st, id, e.lines, t0) : null;
  };
  const started = startedIds(st).filter((id) => !!trees[id]);
  const dueAll = started.reduce((a, id) => a + (masteryOf(id)?.due ?? 0), 0);

  if (view.kind === 'run') {
    const entries: RunEntry[] = view.ids.flatMap((id) => (trees[id] ? [trees[id]!] : []));
    return (
      <OpeningRun
        key={view.key}
        mode={view.mode}
        entries={entries}
        lineId={view.lineId}
        initial={stRef.current}
        onSave={onSave}
        onPlay={onPlay}
        now={now}
        onExit={() => setView(view.ids.length === 1 ? { kind: 'detail', id: view.ids[0]! } : { kind: 'list' })}
      />
    );
  }

  if (view.kind === 'detail') {
    const id = view.id;
    const e = trees[id];
    const meta = index?.find((x) => x.id === id);
    if (!e || !meta) return null;
    const m = openingMastery(st, id, e.lines, t0);
    const learned = learnedLines(st, id, e.lines).length;
    const left = newLeft(st, t0);
    const tricks = e.lines.filter((l) => isTrick(l.kind)).length;
    const byKind = KIND_ORDER.map((k) => ({ kind: k, lines: e.lines.filter((l) => l.kind === k) })).filter((g) => g.lines.length);
    const lineRow = (l: Line) => {
      const ms = lineMastery(st, id, l, t0);
      return (
        <button key={l.id} type="button" className="tr-line" onClick={() => void run('line', [id], l.id)} data-testid={`opening-line-${l.id}`} data-kind={l.kind} data-mastery={ms}>
          <span className={`tr-dot is-${ms}`} role="img" aria-label={MASTERY_TEXT[ms]} title={MASTERY_TEXT[ms]} />
          <span className="tr-line-name">{l.name}</span>
          <span className="tr-line-len">{Math.ceil(l.moves.length / 2)} moves</span>
        </button>
      );
    };
    return (
      <div className="tr tr-home" data-testid="opening-detail" data-opening={id}>
        <header className="tr-header">
          <button type="button" className="kz-icon-btn" onClick={() => setView({ kind: 'list' })} aria-label="Back" data-testid="opening-detail-back">
            <BackIcon />
          </button>
          <h1 className="rv-heading">{meta.name}</h1>
          <span />
        </header>
        <section className="rv-card tr-card tr-open-card">
          <p className="rv-text tr-idea">{e.tree.idea}</p>
          <ul className="tr-ideas">
            {e.tree.keyIdeas.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
          <MasteryBar m={m} total={m.total} />
          <p className="rv-text rv-muted tr-open-prog" data-testid="opening-progress">
            {m.mastered}/{m.total} lines mastered · {m.learning + m.shaky} learning · {m.new} new
          </p>
          <div className="tr-open-actions">
            <button type="button" className="kz-btn kz-btn-primary rv-action" disabled={m.new === 0 || left <= 0} onClick={() => void run('learn', [id])} data-testid="opening-learn">
              {learned === 0 ? 'Learn this opening' : 'Learn new line'}
            </button>
            {m.due > 0 || learned === 0 ? (
              <button type="button" className="kz-btn kz-btn-quiet rv-action" disabled={m.due === 0} onClick={() => void run('practise', [id])} data-testid="opening-practise">
                {m.due ? `Practise · ${m.due} due` : 'Practise'}
              </button>
            ) : (
              <button type="button" className="kz-btn kz-btn-quiet rv-action" onClick={() => void run('weakest', [id])} data-testid="opening-weakest">
                Weakest lines
              </button>
            )}
            <button type="button" className="kz-btn kz-btn-quiet rv-action" disabled={tricks === 0} onClick={() => void run('traps', [id])} data-testid="opening-traps">
              Traps &amp; tricks
            </button>
            <button type="button" className="kz-btn kz-btn-quiet rv-action" disabled={learned === 0} onClick={() => void run('playout', [id])} data-testid="opening-playout">
              Play it out
            </button>
          </div>
          {m.new > 0 && left <= 0 && <p className="rv-text rv-muted" data-testid="opening-limit">That is enough new lines for today.</p>}
        </section>
        {byKind.map((g) => (
          <section key={g.kind} data-testid={`opening-lines-${g.kind}`}>
            <h2 className="tr-group">{KIND_TITLE[g.kind]}</h2>
            <div className="tr-lines">{g.lines.map(lineRow)}</div>
          </section>
        ))}
      </div>
    );
  }

  const mine = (index ?? []).filter((o) => o.color === side);
  const groups: { name: string; items: OpeningIndexEntry[] }[] = [];
  for (const o of mine) {
    const g = groups.find((x) => x.name === o.group) ?? (groups.push({ name: o.group, items: [] }), groups[groups.length - 1]!);
    g.items.push(o);
  }
  const row = (o: OpeningIndexEntry) => {
    const m = masteryOf(o.id);
    const begun = !!m && m.new < m.total;
    return (
      <button key={o.id} type="button" className="tr-row" onClick={() => void open(o.id)} data-testid={`opening-row-${o.id}`}>
        <span className="tr-row-main">
          <span className="tr-row-name">{o.name}</span>
          <span className="tr-row-start">{o.start}</span>
          <MasteryBar m={begun ? m : null} total={m?.total ?? o.lines} />
        </span>
        <span className={`tr-row-prog${begun && m.due ? ' is-due' : ''}`} data-testid={`opening-row-due-${o.id}`}>
          {!begun ? 'New' : m.due ? `${m.due} due` : `${m.mastered}/${m.total}`}
        </span>
      </button>
    );
  };

  return (
    <div className="tr tr-home" data-testid="openings">
      <header className="tr-header">
        <button type="button" className="kz-icon-btn" onClick={onBack} aria-label="Back" data-testid="openings-back">
          <BackIcon />
        </button>
        <h1 className="rv-heading">Openings</h1>
        <span />
      </header>
      {error && <p className="rv-text" data-testid="openings-error">Couldn’t load the openings. Check your connection.</p>}
      {!error && !loaded && <p className="rv-text rv-muted">Loading…</p>}
      {loaded && (
        <>
          {dueAll > 0 && (
            <button type="button" className="kz-btn kz-btn-primary tr-practise-all" onClick={() => void run('practise', started)} data-testid="openings-practise">
              Practise all · {dueAll} due
            </button>
          )}
          <div className="tr-switch" role="tablist" aria-label="Side">
            {(['white', 'black'] as const).map((c) => (
              <button key={c} type="button" role="tab" aria-selected={side === c} className={`tr-switch-btn${side === c ? ' is-active' : ''}`} onClick={() => setSide(c)} data-testid={`openings-side-${c}`}>
                <span className={`tr-switch-dot is-${c}`} aria-hidden="true" />
                {c === 'white' ? 'Play White' : 'Play Black'}
              </button>
            ))}
          </div>
          {groups.map((g) => (
            <section key={g.name}>
              <h2 className="tr-group">{g.name}</h2>
              <div className="tr-rows">{g.items.map(row)}</div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
