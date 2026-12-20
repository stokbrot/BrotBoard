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
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd6 {The queen is safer here but blocks the d-pawn.} 4.d4 {Centre again.} Nf6 5.Nf3 {Develops.} c6 6.Bc4 {Natural development.} Bf5 7.Ne5 {Knight to the centre: it hits f7 and clears the way for g4 to chase the bishop.} e6 8.g4 {Wins time: the bishop must leave f5.} Bg6 9.h4 {Threatens h5 and traps the bishop on g6 if it does not move again.}',
    },
    {
      kind: 'main',
      name: '3...Qd8',
      weight: 20,
      moves:
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 {The solid retreat.} 4.d4 {Centre.} Nf6 5.Nf3 {Develops.} Bf5 6.Bd3 {Offers to trade the active bishop.} Bxd3 7.Qxd3 {Recaptures with a good queen on d3.} e6 8.Qb5+ {Hits b7 with check; Black must block and the pawn falls.} Nbd7 9.Qxb7 Bd6 10.O-O {Castle; you are a pawn up and Black has little for it.}',
    },
    {
      kind: 'main',
      name: '2...Nf6 3.d4 Nxd5',
      weight: 30,
      moves:
        '1.e4 d5 2.exd5 Nf6 3.d4 {Take the centre; if Black takes the pawn back you stay ahead in space.} Nxd5 4.Nf3 {Develops and guards d4.} g6 5.Be2 {Simple development.} Bg7 6.O-O O-O 7.c4 {Kicks the knight and gains space.} Nb6 8.Nc3 {Develops with a solid centre.} Nc6 9.d5 {Kicks the knight and gains space; the knight has to go back.} Nb8 10.Qb3 {Hits b7 and the knight on b6 and keeps Black tied up.}',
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
        '1.e4 d5 2.exd5 Nf6 3.d4 Nxd5 4.Nf3 c6 5.Bc4 {Hits the knight and eyes f7.} Nb6 6.Bb3 {Keeps the bishop on the diagonal.} Bf5 7.c4 {Kicks the knight again and takes space; the d4 pawn is safe.} e6 8.O-O {Castle and finish development.}',
    },
    {
      kind: 'trap',
      name: 'Poisoned a2',
      weight: 8,
      moves:
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3 c6 6.Bc4 Bf5 7.Bd2 e6 8.Qe2 Bb4 {Pins the knight and hopes to win a pawn.} 9.O-O-O {Castling long brings the rook next to a2: it is a trap, not a weakness.} Bxc3 10.Bxc3 Qxa2 {Greedy. The queen walks into the bishop.} 11.Bxa2 {The bishop on c4 simply takes the queen.}',
    },
    {
      kind: 'trap',
      name: 'Greedy bishop on c2',
      weight: 6,
      moves:
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd6 4.d4 Nf6 5.Nf3 c6 6.Bc4 Bf5 7.Ne5 e6 8.g4 Bg6 9.h4 Bxc2 {Takes a pawn and runs, but the bishop is caught.} 10.Qxc2 {Black has lost a bishop for a pawn, and h4-h5 is still coming.}',
    },
    {
      kind: 'punish',
      name: 'Bishop chased on g4',
      weight: 8,
      moves:
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.d4 c6 5.Nf3 Bg4 6.h3 {Asks the bishop what it wants to do.} Bh5 7.g4 {Gains space with tempo; the bishop has no good square.} Bg6 8.Ne5 {The knight lands in the centre and the bishop is cut off from the game.}',
    },
    {
      kind: 'punish',
      name: 'Knight to c6, pawn forks it',
      weight: 6,
      moves:
        '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 4.d4 Nf6 5.Nf3 Bf5 6.Bd3 Bxd3 7.Qxd3 Nc6 {Natural development, but it walks into a pawn push.} 8.d5 {Hits the knight; if it retreats to b8, the queen check on b5 wins b7.} Nb8 9.Qb5+ Nbd7 10.Qxb7 {A pawn up and the rook on a8 is under pressure.}',
    },
  ],
};

export default o;
