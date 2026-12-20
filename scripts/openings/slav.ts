import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'slav',
  name: 'Slav Defence',
  color: 'black',
  group: 'vs 1.d4',
  idea: 'Support d5 with ...c6 and bring the light bishop out before locking it in with ...e6.',
  keyIdeas: [
    '...c6 backs up d5 and leaves the c8-bishop free to go to f5 or g4.',
    'Take on c4 only when it is safe, then hold the pawn with ...b5 or just give it back with ...e6.',
    'Develop with ...Nf6, ...Bf5, ...e6 and ...Nbd7, then castle.',
    'Free your game with ...c5 or ...e5 once your pieces are out.',
    'Watch b7: after Qb3 the pawn needs a guard, and the bishop on f5 does not give one.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Main Slav: 4.Nc3 dxc4 5.a4 Bf5',
      weight: 45,
      moves:
        'd4 d5 c4 {White attacks d5.} c6 {Supports d5 and keeps the c8-bishop free.} Nf3 Nf6 Nc3 dxc4 {Wins the pawn for now. White cannot regain it easily.} ' +
        'a4 {Stops ...b5, so Black cannot keep the pawn.} Bf5 {Develops the bishop outside the pawn chain before ...e6.} e3 e6 {Now the bishop is safe and the e6 pawn guards d5 and f5.} ' +
        'Bxc4 Bb4 {Pins the knight on c3 and prepares ...Nbd7 and castling.} O-O Nbd7 {Heads for the ...e5 break.} ' +
        'Qe2 Bg6 {Keeps the bishop safe from e4 and out of the way of White\'s pawns.} e4 O-O Bd3 Bh5 {Keeps the bishop alive; White\'s e5 push is met by calm development.}',
    },
    {
      kind: 'main',
      name: 'Exchange Slav: 3.cxd5 cxd5',
      weight: 15,
      moves:
        'd4 d5 c4 c6 cxd5 cxd5 {Opens the c-file. The structure is symmetrical, so just develop well.} Nc3 Nf6 Bf4 Nc6 {Attacks d4 and prepares ...Bf5.} ' +
        'e3 Bf5 {Develops the bishop before closing the centre.} Nf3 e6 {Solid. The d5 pawn is firm.} Qb3 Bb4 {Develops with a pin and blocks the b-file, so b7 is safe.}',
    },
    {
      kind: 'main',
      name: 'Quiet 4.e3 Bf5',
      weight: 15,
      moves:
        'd4 d5 c4 c6 Nf3 Nf6 e3 {A quiet move. White keeps the pawn chain solid.} Bf5 {Get the bishop out before ...e6.} Nc3 e6 Nh4 {Wants to trade the bishop.} Bg6 {Keeps the bishop; the knight trade gives you a half-open h-file.} ' +
        'Nxg6 hxg6 {Take with the h-pawn: it opens the h-file and supports ...Nbd7 and ...Bd6.} Bd3 Nbd7 {Heads for ...Bd6 and ...O-O or ...e5.}',
    },
    {
      kind: 'side',
      name: '6.Ne5 against the bishop',
      weight: 10,
      moves:
        'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 {Aims at c4 and hits the bishop\'s diagonal.} Nbd7 {Challenges the knight at once.} Nxc4 Qc7 {Pressure on c4 and the bishop is guarded.} ' +
        'g3 e5 {Central break: the pawns are loose and White\'s development is slow.} dxe5 Nxe5 Bf4 Nfd7 {Blocks the bishop line to the queen.}',
    },
    {
      kind: 'side',
      name: 'Meran-style: 3.Nc3 and 3.e3',
      weight: 10,
      moves:
        'd4 d5 c4 c6 Nc3 Nf6 e3 {A calm Semi-Slav setup.} e6 {Now it is a Semi-Slav.} Nf3 Nbd7 {Heads for ...dxc4 and ...b5.} Bd3 dxc4 Bxc4 b5 {The Meran: chase the bishop and fight for space.} Bd3 a6 e4 c5 {Counter-hit the centre.}',
    },
    {
      kind: 'side',
      name: 'London 2.Bf4',
      weight: 8,
      moves:
        'd4 d5 Bf4 {The London bishop comes out early.} c6 {Keep the Slav structure.} e3 Bf5 {Bring your bishop out too, before ...e6.} c4 e6 Nc3 Nd7 {Keeps ...Ngf6 and ...dxc4 ready.} Nf3 Ngf6 {Solid. Castle next.}',
    },
    {
      kind: 'side',
      name: 'London 2.Nf3 Nf6 3.Bf4',
      weight: 8,
      moves:
        'd4 d5 Nf3 Nf6 Bf4 c6 {Same plan: ...c6, ...Bf5 and ...e6.} e3 Bf5 Nbd2 e6 c3 Nbd7 Be2 Be7 {Solid. Castle next and aim for ...c5 or ...e5.} O-O O-O',
    },
    {
      kind: 'punish',
      name: 'Queen grabs d5',
      weight: 3,
      moves: 'd4 d5 c4 c6 cxd5 cxd5 Qb3 {Hits d5 and b7.} Nc6 {Adds a defender to d5 with a threat on d4.} Qxd5 {This loses: d5 is guarded by my queen, so the queen just gets taken.} Qxd5 {Wins the queen for a pawn.}',
    },
    {
      kind: 'side',
      name: 'Qb3 hits b7',
      weight: 8,
      moves:
        'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Qb3 {Hits b7 and d5. Do not ignore the threat: the bishop on f5 does not guard b7.} Qb6 {Safe: offers the queen trade, so b7 is covered. ...Nbd7 or ...e6 would hang b7.} ' +
        'cxd5 Qxb3 axb3 cxd5 {The structure is fine and Black is comfortable.}',
    },
    {
      kind: 'trap',
      name: 'Greedy Nxb5 on the protected pawn',
      weight: 5,
      moves:
        'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 {White grabs the centre at once.} b5 {Keeps the pawn; the pawn on b5 is protected by c6.} e5 Nd5 {The knight jumps to the centre and hits c3.} Ng5 e6 {Solid: opens the f8 bishop and keeps the d5 knight firmly supported.} ' +
        'Nxb5 {White grabs the pawn, but b5 is protected.} cxb5 {The c-pawn takes: Black is a whole knight up for a pawn.}',
    },
  ],
};

export default o;
