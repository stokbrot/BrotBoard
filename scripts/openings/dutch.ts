import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'dutch',
  name: 'Dutch Defence (Leningrad)',
  color: 'black',
  group: 'vs 1.d4',
  idea: 'Control e4 with ...f5, fianchetto the bishop on g7 and play for a kingside attack.',
  keyIdeas: [
    '...f5 stops e4 and claims space. Set up with ...Nf6, ...g6, ...Bg7, ...O-O and ...d6.',
    'The queen often goes to e8 and then h5 or g6 to support ...e5 or ...Ne4.',
    'The big break is ...e5 (or ...c6 and ...Qc7 with ...e5) once your pieces are ready.',
    'Your king is a little airy: watch the e8-h5 diagonal and the pawn on e6/g6 squares.',
    'Against 2.e4 (Staunton Gambit) take the pawn and give it back for a calm game.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Fianchetto, 2.g3',
      weight: 45,
      moves: `1.d4 f5 2.g3 {The most common move at club level: White fianchettoes.} Nf6 {Develops and controls e4.}
        3.Bg2 g6 {Starts the Leningrad setup.} 4.Nf3 Bg7 {The bishop eyes the long diagonal.}
        5.O-O O-O 6.c4 d6 {Keeps e5 under control and prepares ...Qe8.} 7.Nc3 Qe8 {The queen heads for h5 or g6 and eyes e4.}
        8.d5 {White gains space and stops ...e5 for now.} Na6 {The knight goes to c5 and hits e4 and a4.}
        9.Rb1 c5 {Challenges the centre; ...c5 stops White from playing e4 easily.} 10.dxc6 bxc6 {Opens the b-file and keeps the centre solid.}`,
    },
    {
      kind: 'main',
      name: 'Classical, 2.c4 and 3.Nc3',
      weight: 25,
      moves: `1.d4 f5 2.c4 Nf6 3.Nc3 g6 {Same setup against the English-style start.}
        4.Nf3 Bg7 5.g3 O-O 6.Bg2 d6 7.O-O Qe8 {Same plan as against 2.g3.}
        8.Re1 Na6 9.e4 fxe4 10.Nxe4 Nxe4 11.Rxe4 Nb4 {The knight heads for d3 and c2, hitting White's queenside and the d3 square.}`,
    },
    {
      kind: 'side',
      name: 'London System, 2.Bf4',
      weight: 10,
      moves: `1.d4 f5 2.Bf4 Nf6 3.e3 g6 {You can still play your usual setup against the London.}
        4.Nf3 Bg7 5.Be2 O-O 6.O-O d6 {Keeps e5 covered.} 7.c4 c6 {Gives the queen the c7 square and prepares ...Qc7.}`,
    },
    {
      kind: 'side',
      name: 'Staunton Gambit, 2.e4',
      weight: 8,
      moves: `1.d4 f5 2.e4 fxe4 {Take the pawn; you can give it back later.} 3.Nc3 Nf6 4.Bg5 g6 {Prepares ...Bg7 and ...d6. ...e6 allows Nxe4 with a good game for White.}
        5.f3 {White tries to rebuild the centre.} exf3 6.Nxf3 Bg7 {The bishop eyes d4 and the long diagonal.} 7.Bc4 c6 {Stops d5 and Nb5 and prepares ...Qa5 or ...d5.}`,
    },
    {
      kind: 'side',
      name: 'Bg5 against ...f5, 2.Bg5',
      weight: 6,
      moves: `1.d4 f5 2.Bg5 h6 {Asks the bishop what it wants.} 3.Bh4 g5 {Wins space; the bishop can be locked out.}
        4.e3 Nf6 {Do not capture on h4: Qh5 mates.} 5.Bg3 d6 {Calm. The bishop on g3 has few squares.} 6.Nf3 Bg7`,
    },
    {
      kind: 'side',
      name: '2.Nc3',
      weight: 6,
      moves: `1.d4 f5 2.Nc3 Nf6 3.Bg5 e6 {Blocks the pin and prepares to meet e4.} 4.e4 fxe4 5.Nxe4 Be7 6.Bxf6 Bxf6 {Two bishops.} 7.c3 O-O`,
    },
    {
      kind: 'side',
      name: 'Queen out early, 2.Qd3',
      weight: 3,
      moves: `1.d4 f5 2.Qd3 Nf6 3.g3 g6 4.Bg2 Bg7 5.Nf3 O-O 6.O-O d6 {The queen on d3 does little.} 7.c4 Qe8`,
    },
    {
      kind: 'trap',
      name: 'Bishop trapped on g3',
      weight: 3,
      moves: `1.d4 f5 2.Bg5 h6 3.Bh4 g5 4.Bg3 {A natural retreat, but the bishop has few squares.} f4 {The pawn attacks the bishop and it has no safe square.}
        5.Bxf4 {White grabs a pawn and loses a piece for two pawns.} gxf4 {The bishop is lost for two pawns.}`,
    },
    {
      kind: 'punish',
      name: 'Staunton: Nxe4 too early',
      weight: 6,
      moves: `1.d4 f5 2.e4 fxe4 3.Nc3 Nf6 4.Bg5 g6
5.Nxe4 {White wins the pawn back, but the knight on e4 is attacked and nothing guards it.} Nxe4 {The f6 knight simply takes it. Bg5 does not hit my queen because e7 blocks it.}
6.Bf4 Bg7 {I am a full knight up; ...O-O and ...d6 finish the development.}`,
    },
    {
      kind: 'avoid',
      name: 'Never take on h4: Qh5 mate',
      weight: 4,
      moves: `1.d4 f5 2.Bg5 h6 3.Bh4 g5 4.e4 {White opens the d1-h5 diagonal.} Bg7 {Safe: it leaves f8 free for the king. 4...fxe4 or 4...gxh4 lose at once to Qh5#.}
        5.exf5 gxh4 {Now Qh5+ is only a check.} 6.Qh5+ Kf8 {The king steps aside and I am a piece up.}`,
    },
  ],
};

export default o;
