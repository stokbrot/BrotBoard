# Plan: training (stages 7–8)

Status: **planned, not started.** Revised Dec 17 after the user's answer:

- Puzzles are **general rated puzzles with a puzzle rating, like chess.com**, and there must
  always be new ones.
- The opening trainer is mainly for **learning new openings**.
- No Insights for now.

Build nothing until the user says to start.

The user's top priority: **the app stays clear and minimal.** Every rule below follows from that.

## Product rules

- **One new entry point.** A "Train" button in the app header (icon + short word), next to the
  account picture. No tab bar, no new menu.
- **The Train screen has two tiles**: Puzzles (shows my puzzle rating) and Openings (shows the
  opening I am learning and its progress, e.g. "Italian Game · 14/30"). One tap starts.
- **Trainer screens reuse the review screen's parts**: `ReviewBoard`, the move card, the bottom
  button row, sounds and label icons. No new visual language.
- **No settings.** No streaks, badges, leaderboards, timers or notifications.
- **Everything stays on the device** (IndexedDB) or is a static file. No backend.
- Taps from app open to the first puzzle: 2.

## Stage 7: Rated puzzles

### Puzzle data

- Source: the Lichess puzzle database (`database.lichess.org/lichess_db_puzzle.csv.zst`,
  **CC0**, about 5 million puzzles with Glicko-2 ratings and themes). Keep a licence note in
  `licenses/lichess-puzzles.md` and mention it in the README.
- Build-time script `scripts/build-puzzles.ts` (run by the lead, **output committed**, not run
  in the Cloudflare build):
  - Filter: popularity ≥ 85, plays ≥ 300, rating deviation ≤ 90, no puzzles longer than
    8 plies.
  - Keep about **150,000 puzzles**, rating 400–2800, more of them where club players are
    (600–1800). At 50 puzzles a day that lasts over 8 years: "always new ones".
  - Split into **rating buckets of 50 points**, each bucket into **chunk files of 500 puzzles**:
    `public/puzzles/<bucket>/<n>.json` plus `public/puzzles/index.json` (chunk counts per
    bucket). One puzzle ≈ 110 bytes, one chunk ≈ 55 KB raw / ≈ 20 KB compressed, all ≈ 300
    files and ≈ 16 MB (Cloudflare limits: 20,000 files, 25 MiB per file; fine).
  - Compact row: `[id, fen, moves (UCI, space-separated), rating, themes (short codes)]`.
- The service worker does **not** precache puzzles. The app fetches one chunk at a time when
  needed, keeps it in IndexedDB, and fetches the next chunk while the user is still on the
  current one, so puzzles keep working offline for a while.
- This session's network does not allow `database.lichess.org`. When stage 7 starts, the lead
  proposes adding that host with `update_environment` (the user approves one prompt). Never ask
  the user to download anything.

### Puzzle rules (as Lichess defines its puzzles)

- The puzzle FEN is the position **before the opponent's move**. The first move in `moves` is
  played automatically (animated), then the user must find each of their moves; the
  opponent's replies are played automatically.
- A wrong move fails the puzzle. On the last move, any checkmate counts as correct.
- After a fail: the board shows the right move as an arrow. "Retry" lets the user play it
  out (unrated), "Next" goes on.

### Puzzle rating (like chess.com)

- **Glicko-2**, the same system the puzzle ratings use, so my rating and puzzle ratings are on
  one scale. Start: 1000, RD 350 (moves fast in the first ~20 puzzles), then RD floor 60.
  Pure functions in `src/train/glicko.ts`, `now` injected, unit-tested against published
  Glicko-2 examples.
- **First attempt counts.** Solved → win, failed or "Show solution" → loss. Retries are unrated.
- **Next puzzle:** a not-yet-seen puzzle from the bucket nearest to my rating, randomly
  ±100 around it, so it feels varied. Seen puzzle ids are stored (a compact set per chunk).
- After each puzzle the card shows the rating and the change, coloured: `1043 +9` / `1031 −12`.
- Below the puzzle card one small line: the puzzle's theme in plain words ("Fork",
  "Mate in 2"). Theme names are our own short list, mapped from the Lichess theme codes.
- No puzzle history screen, no charts. The Puzzles tile shows the rating only.

### Screen

Train → Puzzles: a line above the board ("White to move" / "Black to move"), the board from the
side to move, then after the attempt the card with ✓ or ✗, rating change and theme. Bottom
row: `Show solution · Next` while solving, `Retry · Next` after a fail, `Next` after a solve.

## Stage 8: Opening trainer (rebuilt Dec 19: traps inside the openings, mastery, five drills)

The trainer is for **really mastering** a small repertoire: deep main lines, the common
sidelines at 800–1500, traps I can set, mistakes I must punish, traps I must not walk into, and a
short explanation for the important moves. There is no separate Traps group any more.

### Opening data

- **Source files** `scripts/openings/<id>.ts` (our own selection and wording), one per opening,
  `export default` an `OpeningSource` (`scripts/openings/format.ts`, rules in
  `scripts/openings/README.md`): id, name, colour, list group ("1.e4", "1.d4", "Flank",
  "vs 1.e4", "vs 1.d4", "vs others"), idea, 3–5 key ideas, and lines. Each line has a **kind**
  (`main`, `side`, `trap`, `punish`, `avoid`), a name, a weight (1–100, how often opponents go
  there; default main 50, others 10) and SAN moves with `{notes}` after moves. One move of mine
  per position across the whole file.
- `npx tsx scripts/check-openings.ts [id]`: fast check (legal moves, format, one move of mine
  per position, note length, duplicate lines as a warning).
- `npx tsx scripts/build-opening-trees.ts [--no-engine] [--only id,id] [--skip-bad]`:
  - checks every file; any problem stops the build (`--skip-bad` skips that file instead),
  - merges the lines of one opening into one tree (`scripts/opening-merge.ts`, unit-tested). A
    note belongs to the move just played; two different notes for one move keep the first one
    (warning). Two lines with the same moves keep the first one (warning).
  - Stockfish (node engine, 300k nodes): my moves may lose at most **0.05** expected points in
    main and side lines and **0.15** in trap, punish and avoid lines (a move shared with a main
    line gets the stricter limit). Trap, punish and avoid lines must **end at least 0.6** for me.
    Weak opponent moves are only reported.
  - Output (committed): `public/openings/<id>.json` = `OpeningTree` { id, name, color, group,
    idea, keyIdeas, root (move tree; nodes carry san, book name, note), lines (id = hash of the
    UCI moves, kind, name, weight, UCI moves) } and `public/openings/index.json` = list of
    { id, name, color, group, idea, lines, positions, start, kinds }. Without `--only` the folder
    is rebuilt (old files such as the former `trap-*.json` disappear).

### Screens

- **Train → Openings:** a White / Black switch, then the openings of that colour grouped by
  `group`. Each row: name, first moves, a thin mastery bar (mastered / learning / needs work),
  and the due count ("3 due", "New", or "4/13" mastered). "Practise all · n due" on top when
  anything is due.
- **Opening detail:** idea and key ideas, mastery bar with "x/y lines mastered", four buttons:
  `Learn new line`, `Practise · n due` (becomes `Weakest lines` when nothing is due),
  `Traps & tricks`, `Play it out`. Below, the lines under "Main lines", "Sidelines", "Traps you
  can set", "Punish their mistakes", "Traps to avoid", each with a mastery dot. Tapping a line
  plays it (learn if new, practice otherwise, with an `Again` button at the end).
- **Run:** board from my side; above it the heading, the line's kind badge and name. The card
  under the board shows the notes of the last two moves (mine and the reply). In trap and punish
  lines, right after the opponent's mistake: "They fell for the trap! Find the win." /
  "Mistake! Find the punishment."; in avoid lines "Careful, this is a trap. Find the safe move."
  A wrong move: "Not your repertoire move" with `Try again` and `Show move`. At the end:
  `Next` (when the drill has more), `Play on` (free board from that position), `Done`.
- Learning a new line: the board plays the line by itself, waiting longer on moves with a note
  (`Next move` and `Skip` buttons), then I play it once with hints. Then it is learned.

### Drills (`src/train/openingDrill.ts`, pure)

| Drill | Picks |
|---|---|
| Learn | next unlearned line in learning order: main lines, then side lines, then trap/punish/avoid (file order inside); at most **5 new lines a day** |
| Practise | learned lines with due positions, most due first |
| Traps & tricks | trap, punish and avoid lines, due or not: learned ones first (most due, lowest box), new ones are learned while the daily limit allows; goes round all of them |
| Play it out | from the start, the opponent's reply is drawn at random weighted by the summed weights of the learned lines below it, until the end of a line |
| Weakest | learned lines with the lowest average box, round by round |

A line counts as learned when it was watched and played once, or when every one of my
positions in it is already scheduled through other lines.

### Spaced repetition and mastery

`src/train/schedule.ts`, Leitner boxes per position (key `<opening id>:<hash of the EPD>`, so
transpositions share one schedule and progress survives when lines are rewritten):

| Box | Due again after |
|---|---|
| 0 | same session |
| 1 | 1 day |
| 2 | 3 days |
| 3 | 7 days |
| 4 | 21 days |
| 5 | 60 days, then stays |

Only the first try at a position in a line counts. Wrong or `Show move` → box 0. Right → one box
up if the position is due; right on a position that is not due yet changes nothing. Positions of
lines never learned stay out of the schedule. Each schedule remembers its best box.

Mastery per line: **new** (not learned), **needs work** (a position fell back to box 0/1 after
reaching box 2, or was right once and is overdue by more than a day), **mastered** (all my
positions in box 3 or higher), otherwise **learning**. The Train tile shows the current opening
and "positions in box ≥ 2 / all my positions".

Stored state (`train.openings` in IndexedDB) is sanitised on load: damaged entries are dropped,
and so is the state of openings that are no longer in the index.

### Added after stage 8 (user request, Dec 17)

- **Free board:** a third, slim row on the Train screen. Both sides are mine, every move gets the
  review label. Analysis only, no bot. "Play on" at the end of an opening line opens it there.

## Later, not planned now

- Insights ("what to work on"), puzzles from my own mistakes, linking my games' Book moves to
  the learned openings. The user decides later.

## Spec changes (lead does them when a stage starts)

- `SPEC.md` rules: "no puzzles" becomes "rated puzzles and the opening trainer only as in
  PLAN-TRAINING.md". "No statistics dashboard" stays.
- `CLAUDE.md` "Rules": same change; add `src/train/`, `public/puzzles/`, `public/openings/` to
  the layout; note that puzzle and opening data are generated by scripts and committed.

## Build with Sonnet subagents

The lead (this session) writes the shared types and the storage, then hands out exactly scoped
work. Subagents run with `model: "sonnet"`. Rules:

1. **Lead first, alone:** `src/train/types.ts` (below), new IndexedDB stores `puzzleChunks`,
   `puzzleState`, `openingState` (version bump + migration test), the Train button and an empty
   Train screen with two tiles. Commit. Everyone builds against this commit.
2. **One file set per agent; no two agents touch the same file.** The lead merges.
3. **Every brief contains:** goal, files it may create or change (exhaustive list), files it must
   read, the types it builds on, the tests it must add and pass, the commands to run
   (`npm test`, `npx tsc --noEmit`, the relevant Playwright file with `--project=phone-375`),
   and "Do not change shared types; ask the lead in your final report instead."
4. **The lead checks by running**, not by reading summaries: tests, build, screenshots at 375 px
   and desktop, and plays at least 10 puzzles and 2 opening lines in the browser.
5. Each stage ends like every stage: PROGRESS.md, push, PR update, under 10 lines to the user.

### Shared types

```ts
// src/train/types.ts
/** One puzzle as stored in a chunk file. */
export interface PuzzleRow { id: string; fen: string; moves: string[]; rating: number; themes: string[] }
export interface PuzzleIndex { bucketSize: 50; buckets: Record<number, number> } // bucket start → chunk count
export interface Glicko { rating: number; rd: number; vol: number; updatedAt: number }
export interface PuzzleState { me: Glicko; seen: Record<string, string[]>; played: number } // chunk key → seen ids
export interface PuzzleOutcome { puzzle: PuzzleRow; solved: boolean; before: number; after: number }

export interface Schedule { box: 0 | 1 | 2 | 3 | 4 | 5; dueAt: number; seen: number; best?: number }
export interface OpeningNode { uci: string; san: string; name?: string; note?: string; children: OpeningNode[] }
export interface OpeningLine { id: string; kind: 'main' | 'side' | 'trap' | 'punish' | 'avoid'; name: string; weight: number; moves: string[] }
export interface OpeningTree { id: string; name: string; color: Color; group: string; idea: string; keyIdeas: string[]; root: OpeningNode[]; lines: OpeningLine[] }
export interface OpeningState { current?: string; positions: Record<string, Schedule>; learned: Record<string, string[]>; newToday: { day: string; count: number } }
```

### Agent split

| Stage | Agent (sonnet) | Owns | Tests |
|---|---|---|---|
| 7 | **PuzzleData** | `scripts/build-puzzles.ts`, `src/train/puzzleSource.ts` (index, chunk fetch + IDB cache, prefetch, pick next unseen), `licenses/lichess-puzzles.md` | script on a 2,000-row sample CSV fixture: filters, buckets, chunk sizes; picker never repeats, stays near rating |
| 7 | **Rating** | `src/train/glicko.ts`, `src/train/puzzleRules.ts` (auto first move, solution check, any-mate rule) | Glicko-2 reference examples; rules on 10 fixture puzzles |
| 7 | **PuzzleUI** | `src/ui/train/PuzzleScreen.tsx`, `src/ui/train/TrainScreen.tsx`, CSS block `/* train */` in `styles.css`, `e2e/puzzles.spec.ts` (with fixture chunks) | e2e: solve, fail, retry, show solution, rating change shown; fits 375 px |
| 8 | **OpeningData** | `src/train/openings/catalogue.ts`, `scripts/build-opening-trees.ts`, `src/train/openingTree.ts` | trees built from TSV fixtures; engine check cuts bad lines; "you play this" detection |
| 8 | **Schedule** | `src/train/schedule.ts`, `src/train/openingDrill.ts` (line order, due positions, 3 new lines per day) | box moves, due today, branch choice |
| 8 | **OpeningUI** | `src/ui/train/OpeningScreen.tsx`, `src/ui/train/OpeningList.tsx`, CSS block `/* openings */`, `e2e/openings.spec.ts` | e2e: choose, learn a line, practise, wrong move resets; fits 375 px |
| each | **Reviewer** | none (read-only), report only | tries to break the stage against this plan |

The lead runs the two data scripts (they need the network and the engine), commits their
output, wires everything into the app, and does the final checks.
