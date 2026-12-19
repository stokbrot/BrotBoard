import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'sicilian',
  name: 'Sicilian Defence',
  color: 'black',
  group: 'vs 1.e4',
  idea: 'Fight for the centre from the side with ...c5 and play for a win with a counterattack.',
  keyIdeas: [
    '...c5 trades a wing pawn for the centre pawn and gives Black the half-open c-file.',
    'Against the Open Sicilian play ...d6, ...Nf6, then ...a6 and ...e5, and castle.',
    'Against 2.c3 hit the centre at once with ...Nf6 and win the e5 pawn back.',
    'Against the Smith-Morra give the pawn back at the right moment: ...Nc6, ...e6, ...Qc7, ...Nf6.',
    'Against side systems (Closed, Grand Prix, Bowdler, Wing Gambit) develop calmly and keep the extra centre.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Open Sicilian: English Attack',
      weight: 45,
      moves:
        'e4 c5 Nf3 {Develops and prepares d4.} d6 {Controls e5 and opens the c8 bishop.} d4 cxd4 Nxd4 Nf6 {Hits e4 and forces White to defend it.} Nc3 a6 {Stops Nb5 and Bb5 and prepares ...b5 and ...e5.} Be3 e5 {Kicks the knight and takes space in the centre.} Nb3 {The knight has to retreat.} Be6 {Develops and eyes the c4 square and the b3 knight.} f3 Be7 {Solid. The bishop prepares castling.} Qd2 O-O O-O-O Nbd7 {The knight helps ...b5 and heads for b6 or c5.} g4 b5 {Counter on the wing before White attacks.} g5 b4 {Drives the knight away and gains tempo.} Ne2 Ne8 {The f6 knight must move; e8 keeps the king safe.} f4 a5 {Pawns roll on the queenside.}',
    },
    {
      kind: 'main',
      name: 'Alapin 2.c3',
      weight: 15,
      moves:
        'e4 c5 c3 {The Alapin: White builds a big centre with d4.} Nf6 {Hits e4 at once.} e5 Nd5 {The knight attacks c3 and is safe on d5.} d4 cxd4 Nf3 Nc6 {Pressure on d4 and e5.} cxd4 d6 {Break at the pawn on e5.} Bc4 Nb6 {The knight leaves with tempo on the bishop.} Bb5 dxe5 {Take the pawn.} Nxe5 Bd7 {Unpins and gets the bishop out.}',
    },
    {
      kind: 'main',
      name: 'Moscow 3.Bb5+',
      weight: 12,
      moves:
        'e4 c5 Nf3 d6 Bb5+ {The Moscow Variation, popular with club players.} Bd7 {Offer the trade. It is a simple way to equalise.} Bxd7+ Qxd7 c4 Nc6 {Pressure on d4.} Nc3 Nf6 O-O g6 {The bishop will go to g7 and hit d4.} d4 cxd4 Nxd4 Bg7 {The bishop on the long diagonal makes pressure on d4 and b2.}',
    },
    {
      kind: 'side',
      name: 'Open Sicilian: 6.Bg5',
      weight: 10,
      moves:
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 {White pins and pressures the knight.} e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7 g4 b5 Bxf6 Nxf6 g5 Nd7 f5 Ne5 {The knight lands on e5; Black is fine.}',
    },
    {
      kind: 'main',
      name: 'Smith-Morra Gambit',
      weight: 8,
      moves:
        'e4 c5 d4 cxd4 c3 {The Smith-Morra: a pawn for fast development.} dxc3 Nxc3 Nc6 Nf3 e6 {Solid. Opens the bishop and covers d5.} Bc4 Qc7 {Covers the c-file and eyes h2.} O-O Nf6 Qe2 Ng4 {Threatens ...Nd4 and ...Qxh2. Check White tricks.}',
    },
    {
      kind: 'side',
      name: 'Smith-Morra: quiet 8.Bg5',
      weight: 4,
      moves:
        'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Bg5 Be7 Qe2 O-O {Castle. Black is solid and a pawn up.}',
    },
    {
      kind: 'side',
      name: 'Closed Sicilian 2.Nc3',
      weight: 8,
      moves:
        'e4 c5 Nc3 Nc6 {Natural development; keeps all options.} g3 g6 Bg2 Bg7 d3 d6 f4 e6 {Controls d5 and prepares a solid setup.} Nf3 Nge7 O-O O-O',
    },
    {
      kind: 'side',
      name: 'Grand Prix Attack',
      weight: 8,
      moves:
        'e4 c5 Nc3 Nc6 f4 {The Grand Prix: White goes for a quick king attack.} g6 Nf3 Bg7 Bc4 e6 f5 Nge7 {Do not take on f5. Keep the position closed.} fxe6 fxe6 d3 O-O',
    },
    {
      kind: 'side',
      name: 'Bowdler 2.Bc4',
      weight: 4,
      moves:
        'e4 c5 Bc4 e6 {Blocks the bishop and prepares ...Nc6 and ...d5.} Nf3 a6 a4 Nc6 O-O Nf6 d3 d5 exd5 exd5 Bb3 Bd6',
    },
    {
      kind: 'side',
      name: 'Wing Gambit 2.b4',
      weight: 4,
      moves:
        'e4 c5 b4 cxb4 {Take the pawn; White gets only a little for it.} a3 d5 {Hit the centre at once.} exd5 Qxd5 Nf3 e5 axb4 Bxb4 c3 Bc5',
    },
    {
      kind: 'trap',
      name: 'Siberian Trap',
      weight: 15,
      moves:
        'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 {Threatens ...Nd4 and ...Qxh2.} h3 {A natural move to chase the knight.} Nd4! {The knight hits the queen and eyes h2.} Nxd4 {If White takes the knight Qh2 is mate.} Qh2#',
    },
    {
      kind: 'trap',
      name: 'Siberian Trap: hxg4',
      weight: 10,
      moves:
        'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 h3 Nd4 hxg4 {Greedy: White takes the knight.} Nxe2+ {Black wins the queen.} Nxe2 Qxc4 {Black wins a bishop too.}',
    },
  ],
};

export default o;
