# Opening sources

One file per opening: `scripts/openings/<id>.ts`, `export default` an `OpeningSource` (types and
rules in [`format.ts`](format.ts)). The build turns them into `public/openings/<id>.json`.

The learner is about 800–1500 on chess.com (blitz and rapid). Goal: really master the opening,
not just the first moves. That means deep main lines, the common sidelines at this level, the
traps they can set, the mistakes they must punish, and the traps they must not walk into.
Every important move is explained in one or two short sentences.

## What a file contains

| kind | what | how many |
|---|---|---|
| `main` | the repertoire against the best and most common replies, to move 10–15 (20–30 plies) | 2–4 |
| `side` | other replies that are common at 800–1500, 12–24 plies, ending on my move | 3–6 |
| `trap` | a trap I set: natural opponent move, quick win for me (mate or a piece or more) | 2–4 |
| `punish` | a common opponent mistake (early queen raid, hanging piece, f6/f3 weakening …) and the refutation | 2–3 |
| `avoid` | a trap the opponent can set; my line shows the safe move, the note says what not to play | 1–2 |

- The first line is a `main` line; it is learned first. Order the rest roughly by importance.
- **One move of mine per position** across all lines of the file (a repertoire). Traps and punish
  lines must therefore follow my main-line moves until the opponent deviates.
- `weight` (1–100): rough share of opponents at 800–1500 who go into this line. Main lines
  together carry most of the weight. Traps and punish lines: how often the mistake really happens.
- Lines end on my move (main and side). Traps, punish and avoid lines end when the result is clear.

## Notes (`{...}` after a move)

- Plain, simple English (the app is in English). One or two short sentences, at most 160 characters.
- Explain the idea, not the obvious: why this move, what it threatens, the plan, the pawn break.
- Notes on most of my moves in main lines, on every new idea in side lines, and on the
  opponent's key moves. In traps and punish lines: a note on the opponent's mistake ("This loses
  because …") and on my winning moves. In avoid lines: the note on my safe move says which natural
  move would lose and how.
- Own words only. Do not copy text from books, websites or databases.

## Soundness (checked by the build with Stockfish)

- My moves in `main` and `side` lines may lose at most 0.05 expected points (about a quarter of a
  pawn in a level position). In `trap`, `punish` and `avoid` lines at most 0.15.
- `trap`, `punish` and `avoid` lines must end clearly better for me (+2 or more, or mate).
- Use well-known, sound theory. When unsure about a move, pick the main move of the opening.

## Check

```sh
npx tsx scripts/check-openings.ts <id>     # fast: format, legal moves, one move of mine per position
npx tsx scripts/build-opening-trees.ts     # full build with Stockfish (slow), writes public/openings/
```
