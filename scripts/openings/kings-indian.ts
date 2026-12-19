import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'kings-indian',
  name: 'King’s Indian Defence',
  color: 'black',
  group: 'vs 1.d4',
  idea: 'Let White build a big centre, then attack it with ...e5 and a kingside pawn storm.',
  keyIdeas: [
    'Fianchetto the bishop on g7, castle, and play ...d6 to prepare ...e5.',
    'Hit the centre with ...e5. If White plays d5, the centre closes.',
    'In the closed centre, play ...f5 and push the kingside pawns. White attacks on the queenside.',
    'Keep the dark bishop on g7: it becomes strong once the centre opens or closes.',
    'Against the Sämisch (f3) and Four Pawns (f4) setups, hit the centre fast with ...e5 or ...c5.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Classical: 6.Be2 e5',
      weight: 45,
      moves:
        'd4 Nf6 c4 {White takes space.} g6 {Prepares the fianchetto.} Nc3 Bg7 {The bishop eyes the long diagonal.} e4 d6 {Controls e5 and opens the c8 bishop.} Nf3 O-O {Castle early, the king is safe on g8.} Be2 e5 {The key break: fight for the centre.} O-O Nc6 {Pressure on d4.} d5 Ne7 {The knight heads to the kingside.} Ne1 Nd7 {Clears f6 so the f-pawn can advance.} Be3 f5 {Start the kingside attack.} f3 f4 {Gain space and kick the bishop.} Bf2 g5 {The pawns roll toward the white king.}',
    },
    {
      kind: 'main',
      name: 'Sämisch: 5.f3',
      weight: 15,
      moves:
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 {A solid setup that supports e4.} O-O Be3 e5 {Hit the centre at once.} Nge2 c6 {Keeps d5 under control and the centre flexible.} Qd2 Nbd7 {Develops and eyes e5 and the queenside.}',
    },
    {
      kind: 'main',
      name: 'Fianchetto: 3.Nf3',
      weight: 10,
      moves:
        'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 {Heads for e5 and keeps the c-pawn free.} Nc3 e5 e4 c6 {Holds the centre and supports ...Qb6.} h3 Qb6 {The queen eyes b2 and d4.}',
    },
    {
      kind: 'side',
      name: 'Four Pawns: 5.f4',
      weight: 8,
      moves:
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 {White grabs a huge centre.} O-O Nf3 c5 {Strike at the centre at once.} d5 e6 {Open the centre while White is overextended.} Be2 exd5 cxd5 Bg4 {Pins the knight and aims at d4 and e5.}',
    },
    {
      kind: 'side',
      name: 'London: 2.Bf4',
      weight: 8,
      moves:
        'd4 Nf6 Bf4 g6 {The same setup works against the London.} e3 Bg7 Nf3 O-O Be2 d6 O-O Nbd7 {Next ...e5 or ...c5 to hit the centre.}',
    },
    {
      kind: 'side',
      name: '2.Nf3 and g3',
      weight: 7,
      moves:
        'd4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d6 c4 Nbd7 {Same setup as against 3.Nf3.} Nc3 e5 e4 c6 h3 Qb6',
    },
    {
      kind: 'side',
      name: 'Colle: 3.e3',
      weight: 6,
      moves:
        'd4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O O-O d6 Nbd2 Nbd7 {Get ready for ...e5.} e4 e5 {Fight for the centre.} c3 c6 {Solid and flexible.}',
    },
    {
      kind: 'side',
      name: 'Trompowsky: 2.Bg5',
      weight: 7,
      moves:
        'd4 Nf6 Bg5 Ne4 {Attack the bishop at once.} Bf4 d5 {Take the centre.} e3 c5 Bd3 Nc6 {Pressure on d4.}',
    },
    {
      kind: 'avoid',
      name: 'Exchange on e5: the pin on f6',
      weight: 10,
      moves:
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 {White trades the centre and offers an endgame.} dxe5 Qxd8 {The queens leave.} Rxd8 Bg5 {Pins the knight against the rook on d8.} Re8 {Step the rook off the diagonal. Other moves let Nd5 and Bxf6 win material.}',
    },
  ],
};

export default o;
