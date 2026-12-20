import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'ruy-lopez',
  name: 'Ruy Lopez',
  color: 'white',
  group: '1.e4',
  idea: 'Pressure the knight that guards e5, keep the bishop pair, and build a big centre with c3 and d4.',
  keyIdeas: [
    'Bb5 attacks the defender of e5. Retreat to a4 and keep the bishop on the diagonal.',
    'Castle, play Re1, c3 and d4 to build the centre; h3 stops ...Bg4 pins.',
    'In the Closed Ruy the bishop goes to c2 and the knights head for f1-g3 or b3.',
    'In the Open Ruy (5...Nxe4) Black has easy play but you get the better pawn structure.',
    'Against the Berlin, trade queens early and use your healthy kingside majority.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Closed Ruy Lopez (Chigorin)',
      weight: 40,
      moves: `1.e4 e5 2.Nf3 {Attacks e5 and develops.} Nc6 3.Bb5 {Attacks the knight on c6, which guards e5.} a6
        4.Ba4 {Keeps the bishop on the diagonal and avoids the trade for now.} Nf6 5.O-O {Castle first. Taking e5 now is not yet a threat to worry about.} Be7
        6.Re1 {Protects e4 so the knight is safe, and backs up the later d4.} b5 7.Bb3 {The bishop aims at f7 from b3.} d6
        8.c3 {Prepares d4 and gives the bishop a retreat on c2.} O-O 9.h3 {Stops ...Bg4 and ...Ng4 before starting the centre plan.} Na5
        10.Bc2 {Keeps the bishop; Black's knight on a5 is far from the action.} c5 11.d4 {Strikes in the centre while Black's pieces are scattered.} Qc7
        12.Nbd2 {Heads for f1-g3 and protects e4.} cxd4 13.cxd4 Nc6 14.Nb3 {Hits the a5 square and prepares Be3.} a5 15.Be3 {Develops and covers d4; if ...a4, retreat with Nbd2.} a4
        16.Nbd2 {Safe retreat; the knight can come back to f1.} Bd7 17.Rc1 {Takes the open file and eyes the queen on c7.}`,
    },
    {
      kind: 'main',
      name: 'Open Ruy Lopez (5...Nxe4)',
      weight: 20,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 {The Open Ruy: Black grabs a pawn and you get quick play.}
        6.d4 {Opens the centre at once and uses the pin on the e-file.} b5 7.Bb3 d5 8.dxe5 {Takes space; the pawn on e5 cramps Black.} Be6
        9.c3 {Supports d4 and gives the bishop room; the knight can go to d2.} Be7 10.Nbd2 {Challenges the knight on e4 and heads for b3.} O-O
        11.Bc2 {Keeps the bishop, trades off the strong knight with Nxe4 if needed.}`,
    },
    {
      kind: 'main',
      name: 'Berlin Defence',
      weight: 20,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 {The Berlin: very solid, Black aims to trade queens.} 4.O-O Nxe4
        5.d4 {Attacks the knight and opens the centre.} Nd6 6.Bxc6 {Wrecks Black's pawns before the bishop pair matters.} dxc6
        7.dxe5 {Wins the pawn back and attacks the knight.} Nf5 8.Qxd8+ Kxd8 {Black loses castling but his king is safe.}
        9.Nc3 {Develops and heads for e4 and g5; you have the better pawn structure.} Ke8 10.h3 {Prevents ...Bg4.} Bd7
        11.Ne2 {Heads for g3 and f4 or d4.} h6 12.b3 {Frees the bishop and the knight.}`,
    },
    {
      kind: 'side',
      name: 'Deferred Steinitz (4...d6)',
      weight: 8,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.c3 {Solid. Do not play d4 yet because of the Noah's Ark trap.} Bd7
        6.d4 {Now d4 is fine: Black's bishop is not ready for ...b5 tricks.} Nge7 7.O-O Ng6 8.Re1 {Protects e4 and aims at e5.} Be7
        9.Nbd2 {Heads for f1 and then g3 or e3.} O-O 10.Nf1 {The knight is going to e3 or g3.}`,
    },
    {
      kind: 'side',
      name: 'Classical Defence (3...Bc5)',
      weight: 6,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 Bc5 4.c3 {Prepares d4 and gives the bishop a retreat.} Nf6 5.d3 {Quiet and solid; you build slowly and keep e4 safe.} d6
        6.O-O O-O 7.Re1 {Protects e4 and keeps the centre.}`,
    },
    {
      kind: 'side',
      name: 'Early ...b5 (4...b5)',
      weight: 5,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 b5 {Kicks the bishop at once.} 5.Bb3 {The bishop is fine here and eyes f7.} Bc5
        6.c3 {Prepares d4 and takes the b4 square away.} d6 7.d4 {Strikes in the centre while Black has not castled.} Bb6
        8.dxe5 {The bishop on b6 left the centre, so take the pawn first.} dxe5 9.Qxd8+ {Trades queens so Black has no time to protect e5.} Nxd8 10.Nxe5 {You win a pawn: the e5 pawn only had the knight behind it.}`,
    },
    {
      kind: 'side',
      name: 'Bird Defence (3...Nd4)',
      weight: 4,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 Nd4 {Bird: the knight jumps in at once.} 4.Nxd4 {Removes the intruder; Black is left with a pawn on d4 that you can attack.} exd4
        5.O-O {Castle and keep the bishop on b5 for now.} c6 6.Bc4 {Targets f7 and the d5 square.} Nf6 7.Re1 {Protects e4 and keeps the e-file open.} d6
        8.c3 {Opens lines against the d4 pawn.}`,
    },
    {
      kind: 'side',
      name: 'Schliemann (3...f5)',
      weight: 5,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 f5 {The Schliemann: sharp, but unsound at your level.} 4.d3 {Keeps it simple: take on e4 and castle.} fxe4
        5.dxe4 {The d-file is open and Black's king is a bit loose.} Nf6 6.O-O {Castle and develop; Black has no real compensation.}`,
    },
    {
      kind: 'side',
      name: 'Cozio Defence (3...Nge7)',
      weight: 3,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 Nge7 4.c3 {Prepares d4 and keeps the centre.} g6 5.d4 {Strikes at once.} exd4 6.cxd4 d5
        7.exd5 {Opens the centre and lets the bishop on b5 become active.} Nxd5 8.O-O {Develop and castle; your pieces are more active.}`,
    },
    {
      kind: 'side',
      name: 'Petrov Defence (2...Nf6)',
      weight: 10,
      moves: `1.e4 e5 2.Nf3 Nf6 {Black copies by hitting e4.} 3.Nxe5 {Take the pawn: it is safe.} d6 {Black kicks the knight first; the correct way.}
        4.Nf3 {Back to f3; never play Nxf7 or Nxe5 greedily.} Nxe4 5.d4 {Builds the centre; the knight on e4 needs care.} d5
        6.Bd3 {Develops and attacks the knight.} Nc6 7.O-O Be7 8.c4 {Hits the centre and pushes the knight around.} Nb4 9.Be2 {Retreats; Black's knight on b4 is out of play.} O-O
        10.Nc3 {Challenges the knight on e4.}`,
    },
    {
      kind: 'side',
      name: 'Philidor (2...d6)',
      weight: 6,
      moves: `1.e4 e5 2.Nf3 d6 {The Philidor: solid but passive.} 3.d4 {Strike in the centre at once.} exd4 4.Nxd4 {Your knight is active in the centre.} Nf6
        5.Nc3 {Develops and pressures e4 and d5.} Be7 6.Be2 O-O 7.O-O Re8 8.f4 {Gains space on the kingside and keeps the pressure.}`,
    },
    {
      kind: 'side',
      name: 'Philidor (3...Nf6)',
      weight: 3,
      moves: `1.e4 e5 2.Nf3 d6 3.d4 Nf6 4.Nc3 {Defends e4 and develops.} Nbd7 5.Bc4 {Targets f7.} Be7 6.O-O O-O 7.Qe2 {Supports e4 and prepares Rd1.} c6
        8.a4 {Stops ...b5 and keeps your pawn centre safe.}`,
    },
    {
      kind: 'trap',
      name: 'Petrov Copycat trap',
      weight: 8,
      moves: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 {Greedy copy: this loses the knight.} 4.Qe2 {Pins the knight on e4 against the king.} Nf6
        5.Nc6+ {Discovered check: the queen on d8 falls.}`,
    },
    {
      kind: 'trap',
      name: 'Closed Ruy: ...Nxe4 too late',
      weight: 6,
      moves: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 O-O 8.c3 Nxe4 {Black grabs the pawn, but the knight on e4 is now pinned on the e-file.} 9.Rxe4 {The rook takes the knight, and the e5 pawn is loose.} d5 {Black forks the rook and hopes to win it back.}
        10.Rxe5 {The rook was attacked, so it takes the loose e5 pawn and trades itself off.} Nxe5 11.Nxe5 {You come out clearly ahead: the knight you won on e4 is worth more than the pawn.}`,
    },
    {
      kind: 'punish',
      name: 'Damiano punisher (2...f6)',
      weight: 6,
      moves: `1.e4 e5 2.Nf3 f6 {Damiano: weakens the king and does not defend e5 well.} 3.Nxe5 {Give a knight for the exposed king.} fxe5
        4.Qh5+ {Check. Black's king cannot easily escape.} g6 5.Qxe5+ {Forks king and rook on h8.} Qe7 6.Qxh8 {You win the rook and Black's position is broken.}`,
    },
    {
      kind: 'punish',
      name: 'Damiano: king walk',
      weight: 4,
      moves: `1.e4 e5 2.Nf3 f6 3.Nxe5 fxe5 4.Qh5+ Ke7 {The king is exposed on e7.} 5.Qxe5+ Kf7 6.Bc4+ {Develops with check and wins time.} d5
        7.Bxd5+ {The bishop takes with check and the king is in a mating net.} Kg6 8.h4 {Threatens h5 and a quick mate.}`,
    },
  ],
};

export default o;
