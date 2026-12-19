import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vienna',
  name: 'Vienna Game',
  color: 'white',
  group: '1.e4',
  idea: 'Develop the queen’s knight first and prepare f4 for a quick fight for the centre.',
  keyIdeas: [
    'Nc3 first, then f4 (against ...Nf6) or Bc4 and d3 (against ...Nc6) when it is calm.',
    'Against 2...Nf6 the Vienna Gambit 3.f4 hits e5; take back, then build with Nf3, d4 and Bd3.',
    'Against 2...Nc6 play Bc4, d3 and Nf3: a quiet, safe set-up with the f4 break still ready.',
    'Castle early and keep the king safe before you start an attack.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Vienna Gambit: 3...d5',
      weight: 40,
      moves:
        'e4 e5 Nc3 {Develops a knight and prepares f4. It also keeps the d-pawn free to move.} Nf6 f4 {The Vienna Gambit. White hits e5 and wants a big centre.} d5 {The best answer: strike back in the centre at once.} fxe5 {Take the pawn. Opening the f-file helps White later.} Nxe4 Nf3 {Develops and defends e5. Black’s knight on e4 is strong but can be hit.} Be7 d4 {Takes the centre and prepares Bd3 to challenge the knight.} O-O Bd3 {Hits the e4 knight and gets ready to castle.} f5 {Black tries to keep the pawn on e5 under pressure.} exf6 {Take it. The pawn on f6 pulls the bishop away.} Bxf6 O-O {King safe. White has a solid centre and easy development.}',
    },
    {
      kind: 'main',
      name: 'Bc4 against 2...Nc6',
      weight: 25,
      moves:
        'e4 e5 Nc3 Nc6 Bc4 {Aims at f7 and prepares a calm set-up with d3 and Nf3.} Nf6 d3 {Solid. It supports e4 so Black cannot take it, and opens the bishop on c1.} Na5 Nge2 {Prepares to castle and keeps the f2-f4 break ready without blocking the c-pawn.} Nxc4 dxc4 {Retake with the pawn to open the d-file. The queens meet quickly, but your position is safe.} d6 O-O {King safe. Next ideas: f4 and Be3.}',
    },
    {
      kind: 'side',
      name: 'Vienna Gambit: 3...exf4',
      weight: 15,
      moves:
        'e4 e5 Nc3 Nf6 f4 exf4 e5 {Hits the knight at once. It must leave or be defended.} Qe7 Qe2 {Pins the pawn on e5 against the queen, so Black cannot take it.} Ng8 Nf3 {Develops and defends e5. Black is awkward.} g5 d4 {Take the centre. Black’s extra pawn on f4 is weak.}',
    },
    {
      kind: 'side',
      name: '2...Bc5 (Italian-style)',
      weight: 8,
      moves:
        'e4 e5 Nc3 Bc5 Bc4 {Hits f7. This avoids ...Qh4 ideas and keeps a calm game.} Nf6 d3 {Solid. It guards e4 and stops ...Nxe4.} c6 Nf3 {Develops. Black cannot easily take on e4 because Nxe4 comes.} d6 Bb3 {Keeps the bishop safe from ...d5 and ...b5.} O-O O-O',
    },
    {
      kind: 'side',
      name: '2...d6',
      weight: 7,
      moves:
        'e4 e5 Nc3 d6 Bc4 {Develops and eyes f7. A calm set-up works against ...d6.} Nc6 d3 {Solid. Supports e4 and prepares Nf3 and castling.} Nf6 Nf3 {Develops the last knight.} Be7 O-O {King safe. You can play Bg5 or Nd5 next.}',
    },
    {
      kind: 'side',
      name: 'Bc4 against 2...Nc6 3...Bc5',
      weight: 6,
      moves:
        'e4 e5 Nc3 Nc6 Bc4 Bc5 d3 {Solid. It keeps e4 safe and opens the c1 bishop.} Nf6 Nf3 {Develops. Watch ...Ng4 and keep e4 guarded.} d6 O-O {King safe. Next you can play Na4 or Be3.}',
    },
    {
      kind: 'punish',
      name: 'Free knight on e4',
      weight: 8,
      moves:
        'e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Nxe4 {This loses a piece. The d3 pawn guards e4.} dxe4 {The pawn takes and Black has nothing for the knight.} Qh4 Qe2 {Black has only a pawn for the piece. White just defends and is a clear piece up.}',
    },
  ],
};

export default o;
