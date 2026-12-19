import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-scandinavian',
  name: 'Against the Scandinavian',
  color: 'white',
  group: '1.e4',
  idea: 'After 1.e4 d5 2.exd5 you win a tempo on the Black queen or knight and get the better centre.',
  keyIdeas: [
    'After 2...Qxd5 play 3.Nc3 and 4.d4: you gain time on the queen and own the centre.',
    'Develop quickly: Nf3, Bc4 or Be2, Bd2 or Bf4, castle. Black has no pawn in the centre.',
    'Against 2...Nf6 play 3.d4 and 4.Nf3. If Black takes back with the knight, you lead in development.',
    'Watch the bishop on g4 or f5: h3 asks the question, and Bd3 or Nb5 ideas often punish loose pieces.',
    'Do not hurry to win the d5 pawn back with Bb5+ lines; a calm lead in development is worth more.',
  ],
  lines: [
    {
      kind: 'main',
      name: '3...Qa5 main line',
      weight: 45,
      moves:
        '1.e4 d5 2.exd5 {Takes the pawn. Black must recapture and spends time on the queen or knight.} Qxd5 3.Nc3 {Hits the queen and gains a tempo.} Qa5 4.d4 {Takes the centre while the queen is away.} Nf6 5.Nf3 {Develops and guards d4.} c6 6.Bc4 {Eyes f7 and develops with a clear plan.} Bf5 7.Bd2 {Develops and prepares Qe2 and long castling.} e6 8.Qe2 {Prepares long castling and keeps d4 safe.}',
    },
    {
      kind: 'main',
      name: '3...Qd6',
      weight: 20,
      moves:
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd6 {The queen is safer here but blocks the d-pawn.} 4.d4 {Centre again.} Nf6 5.Nf3 {Develops.} c6 6.Bc4 {Natural development.} Bf5 7.Bd2 {Prepares Qe2 and castling.} e6 8.Qe2 {Prepares long castling.}',
    },
    {
      kind: 'main',
      name: '3...Qd8',
      weight: 20,
      moves:
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 {The solid retreat.} 4.d4 {Centre.} Nf6 5.Nf3 {Develops.} Bf5 6.Bd3 {Offers to trade the active bishop.} Bxd3 7.Qxd3 {Recaptures with a good queen on d3.} e6 8.Bf4 {Develops the last bishop to its best square.}',
    },
    {
      kind: 'main',
      name: '2...Nf6 3.d4 Nxd5',
      weight: 30,
      moves:
        '1.e4 d5 2.exd5 Nf6 3.d4 {Take the centre; if Black takes the pawn back you stay ahead in space.} Nxd5 4.Nf3 {Develops and guards d4.} g6 5.Be2 {Simple development.} Bg7 6.O-O O-O 7.c4 {Kicks the knight and gains space.} Nb6 8.Nc3 {Develops with a solid centre.} Nc6 9.Be3 {Guards d4 and gets ready for Rc1 or Qd2.}',
    },
    {
      kind: 'side',
      name: '2...Nf6 3.d4 Nxd5 4.Nf3 Bg4',
      weight: 15,
      moves:
        '1.e4 d5 2.exd5 Nf6 3.d4 Nxd5 4.Nf3 Bg4 {The bishop eyes the knight on f3 before it is developed.} 5.Be2 {Develops and prepares O-O; h3 can follow.} e6 6.O-O Nc6 7.c4 {Kicks the knight and gains space.} Nb6 8.Nc3 {Develops.} Be7 9.Be3 {Guards d4.}',
    },
    {
      kind: 'side',
      name: '2...Nf6 3.d4 Nxd5 4.Nf3 c6',
      weight: 10,
      moves:
        '1.e4 d5 2.exd5 Nf6 3.d4 Nxd5 4.Nf3 c6 5.Bc4 {Hits the knight and eyes f7.} Nb6 6.Bb3 {Keeps the bishop on the diagonal.} Bf5 7.Nc3 {Develops; the d4 pawn is safe.} e6 8.O-O {Castle and finish development.}',
    },
  ],
};

export default o;
