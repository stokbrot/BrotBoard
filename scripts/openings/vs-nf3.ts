import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-nf3',
  name: 'Against 1.Nf3 and others',
  color: 'black',
  group: 'vs others',
  idea: 'A calm setup against flank openings: ...d5, ...Nf6, ...e6 and ...c5, or ...e5 and ...d5 against the rare first moves.',
  keyIdeas: [
    'Take the centre with ...d5 and do not let White hit it for free.',
    'Develop with ...Nf6 and ...e6, castle quickly with ...Be7 and ...O-O.',
    'Play ...c5 to fight for space and to challenge the long diagonal bishop.',
    'Against 1.b3, 1.g3 and 1.Nc3 the plan is ...e5 with ...d5 and ...Nc6.',
    'Watch the long diagonal: keep d5 and the knight on f6 well protected.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'King\'s Indian Attack',
      weight: 45,
      moves:
        '1.Nf3 d5 {Takes the centre at once. A solid answer to every flank opening.} 2.g3 Nf6 {Develops and watches e4.} 3.Bg2 e6 {Opens the bishop on c8 for later and prepares ...Be7.} 4.O-O Be7 {Quick, safe development.} 5.d3 O-O {King safe. White cannot easily attack now.} 6.Nbd2 c5 {Grabs space on the queenside. Your pawns on d5 and c5 are a strong duo.} 7.e4 Nc6 {Adds pressure on d4 and e5. Do not hurry to take on e4.} 8.c3 e5 {Builds the centre, like a reversed Philidor. Your bishops and knights have good squares.} 9.Re1 d4 {Gains space and blocks the long diagonal for the g2-bishop; the knight on d2 has few good squares.} 10.Nc4 Qc7 {Supports e5 and c5, and keeps an eye on the c4 knight.}',
    },
    {
      kind: 'main',
      name: 'Réti with 2.c4',
      weight: 25,
      moves:
        '1.Nf3 d5 2.c4 e6 {A solid reply. You keep the d5 pawn and can recapture with the e-pawn.} 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O 6.b3 c5 {Fights for the centre. White has no pawn on d4, so ...c5 is easy.} 7.Bb2 Nc6 {Develops and eyes d4.} 8.e3 b6 {Prepares ...Bb7. Both sides develop symmetrically.}',
    },
    {
      kind: 'side',
      name: 'Réti with 3.Nc3',
      weight: 8,
      moves:
        '1.Nf3 d5 2.c4 e6 3.Nc3 d4 {The knight on c3 blocks its own c-pawn, so ...d4 gains space with tempo.} 4.Ne4 Nc6 {Develops and adds to the pressure on d4; the knight on e4 has no future.} 5.d3 e5 {Takes the centre and supports d4. I have more space.}',
    },
    {
      kind: 'side',
      name: 'Réti with 3.d4',
      weight: 7,
      moves:
        '1.Nf3 d5 2.c4 e6 3.d4 Nf6 {Transposes into a normal Queen\'s Gambit Declined.} 4.Nc3 Be7 5.Bf4 O-O 6.e3 c5 {The usual break. It hits the centre at once.} 7.dxc5 Bxc5 {Takes the pawn back with a good bishop.}',
    },
    {
      kind: 'side',
      name: 'Queenside fianchetto 2.b3',
      weight: 8,
      moves:
        '1.Nf3 d5 2.b3 Nf6 3.Bb2 e6 4.e3 Be7 {Same setup as always. Your pawns hold d5 against the bishop on b2.} 5.Be2 O-O 6.O-O c5 {Takes space. The bishop on b2 now meets a closed centre.}',
    },
    {
      kind: 'main',
      name: '1.b3 Nimzo-Larsen',
      weight: 6,
      moves:
        '1.b3 e5 {Takes the centre. The bishop on b2 will bite on e5 but cannot win it.} 2.Bb2 Nc6 {Defends e5 with a developing move.} 3.e3 d5 {Another central pawn. White now has to find something.} 4.Bb5 Bd6 5.f4 Qh4+ {A useful check. White cannot castle quickly and must make a hole.} 6.g3 Qe7 {The queen steps back safely. You keep a healthy centre.} 7.Bxc6+ bxc6 8.fxe5 Bxe5 {Take back with the bishop. The pair of bishops and the centre are yours.}',
    },
    {
      kind: 'side',
      name: '1.g3',
      weight: 5,
      moves:
        '1.g3 e5 {Take the centre. White has not moved a central pawn.} 2.Bg2 d5 3.Nf3 Nc6 {Defends e5 with a developing move.} 4.d3 Nf6 5.O-O Be7 {Prepares castling.} 6.Nbd2 O-O {Safe king. The centre is yours and it is easy to play.}',
    },
    {
      kind: 'side',
      name: '1.f4 Bird',
      weight: 5,
      moves:
        '1.f4 d5 {The natural reply. You take the centre and avoid the sharp gambit lines.} 2.Nf3 Nf6 3.e3 g6 {You fianchetto the bishop. It aims at the weak long diagonal.} 4.Be2 Bg7 5.O-O O-O 6.d3 c5 {Takes space.} 7.Qe1 Nc6 {Develops and eyes d4. The position is level and comfortable.}',
    },
    {
      kind: 'side',
      name: '1.Nc3',
      weight: 4,
      moves:
        '1.Nc3 d5 2.e4 d4 {Gains space and kicks the knight.} 3.Nce2 e5 {Holds the centre. The knight on e2 has no good squares.} 4.Ng3 Nf6 5.d3 Be7 6.Nf3 Nc6 {Natural development. You have more space.}',
    },
    {
      kind: 'side',
      name: '1.b4 Polish',
      weight: 3,
      moves:
        '1.b4 e5 2.Bb2 Bxb4 {Takes the pawn. White\'s compensation is small.} 3.Bxe5 Nf6 {Develops and threatens the bishop later. You are a pawn up.} 4.Nf3 Nc6 {Hits the bishop on e5.} 5.Bb2 O-O {Castle quickly. You keep your extra pawn.}',
    },
    {
      kind: 'punish',
      name: 'Bishop takes e5 too early',
      weight: 8,
      moves:
        '1.b3 e5 2.Bb2 Nc6 3.e3 d5 4.Bb5 Bd6 5.Bxc6+ bxc6 6.Bxe5 {White grabs a pawn.} Bxe5 {The bishop on e5 is lost for only one pawn.} 7.Nf3 Bd6 {You keep the extra piece.}',
    },
  ],
};

export default o;
