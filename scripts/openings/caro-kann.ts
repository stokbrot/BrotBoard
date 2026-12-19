import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'caro-kann',
  name: 'Caro-Kann Defence',
  color: 'black',
  group: 'vs 1.e4',
  idea: 'Support ...d5 with the c-pawn, get the light bishop out before ...e6, and play a solid game.',
  keyIdeas: [
    '...c6 prepares ...d5 without blocking the c8-bishop.',
    'Bring the bishop to f5 or g6 first, then play ...e6.',
    'After the Advance, attack the white pawn chain with ...c5.',
    'Your pawn structure is healthy; trade pieces and win the long game.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Classical: 4...Bf5',
      weight: 45,
      moves: `e4 c6 d4 {Takes the centre. Now ...d5 hits it at once.} d5 Nc3 dxe4 {Trades my d-pawn for White's e-pawn and opens the c8-bishop.} Nxe4
        Bf5 {The point of ...c6: the bishop is out before I play ...e6.} Ng3 Bg6 {Keeps the bishop safe and on the diagonal.}
        h4 h6 {Stops h5 from trapping the bishop with tempo; Bh7 stays a retreat.} Nf3 Nd7 {Prepares ...Ngf6 without a doubled pawn after Nxf6.}
        h5 Bh7 Bd3 Bxd3 {Trading White's best bishop takes the sting out of the attack.} Qxd3 e6
        {Now my position is solid: the e6-pawn guards d5 and the king is safe.} Bd2 Ngf6 O-O-O Be7 {Ready to castle short. Watch for Ne4 and Ne5 ideas.}`,
    },
    {
      kind: 'main',
      name: 'Advance: 3.e5',
      weight: 25,
      moves: `e4 c6 d4 d5 e5 {Grabs space and closes the centre.} Bf5 {The bishop gets out before the pawns lock it in.}
        Nf3 e6 {Now the bishop is safe on f5 and the d5-pawn is guarded.} Be2 c5 {The usual break: hit the base of the pawn chain.}
        Be3 Nc6 c3 Nge7 {The knight heads to g6 and the c6-knight keeps pressure on d4.} Nbd2 Ng6 O-O Be7 {Finish development, then trade on d4 when it suits.}`,
    },
    {
      kind: 'side',
      name: 'Advance: 4.Nc3 and g4',
      weight: 8,
      moves: `e4 c6 d4 d5 e5 Bf5 Nc3 e6 {Same plan: solid pawns first.} g4 Bg6 {The bishop retreats; g4 left White's kingside loose.}
        Nge2 c5 {Hit d4 right away.} h4 h6 {Stops h5 for now.}`,
    },
    {
      kind: 'side',
      name: 'Exchange: 3.exd5 cxd5 4.Bd3',
      weight: 10,
      moves: `e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 {Pressure on d4.} c3 Nf6 Bf4 Bg4 {Pins the f3 knight and tempts Qb3.}
        Qb3 Na5 {The knight attacks the queen, so White has no time to take b7.}`,
    },
    {
      kind: 'side',
      name: 'Panov Attack: 4.c4',
      weight: 10,
      moves: `e4 c6 d4 d5 exd5 cxd5 c4 Nf6 {Hits d5 at once.} Nc3 e6 Nf3 Be7 {Solid; I can castle and play against the isolated pawn later.}
        cxd5 Nxd5 Bd3 Nc6 O-O O-O {Both sides are ready. I want to trade pieces and press on d4.}`,
    },
    {
      kind: 'side',
      name: 'Two Knights: 2.Nc3',
      weight: 8,
      moves: `e4 c6 Nc3 d5 Nf3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 {Same set-up as the Classical.} Ne5 Bh7 {The bishop steps back rather than get hit by h5.}
        d4 e6 {Solid. The bishop on h7 is safe and I can follow with ...Nd7 and ...Ngf6.}`,
    },
    {
      kind: 'side',
      name: 'Fantasy Variation: 3.f3',
      weight: 6,
      moves: `e4 c6 d4 d5 f3 dxe4 {Take the pawn; White wants a gambit but I can keep it.} fxe4 e5 {Hits the centre at once.}
        Nf3 Bg4 {Pins the knight so White cannot keep d4 for free.} Bc4 Nd7 {Covers f6 and e5 and gets ready to castle.}`,
    },
    {
      kind: 'side',
      name: 'Two pawns: 2.c4',
      weight: 4,
      moves: `e4 c6 c4 d5 exd5 cxd5 cxd5 Nf6 {Wins the pawn back by force.} Nc3 Nxd5 Nf3 Nc6 {Develop quickly and aim at the centre.}`,
    },
    {
      kind: 'side',
      name: 'Quiet: 2.d3',
      weight: 4,
      moves: `e4 c6 d3 d5 Nd2 e5 {A King's Indian style set-up for White. I take the centre.} Ngf3 Nd7 g3 Ngf6 Bg2 Bd6 {Solid and flexible, with ...O-O next.}`,
    },
    {
      kind: 'punish',
      name: 'Fantasy: greedy 5.dxe5',
      weight: 8,
      moves: `e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5 Qh4+ {This loses because the check hits e4 and the rook on h1 together.}
        g3 Qxe4+ {Double attack on the king side: the queen also eyes h1.} Qe2 Qxh1 {A whole rook up for the queen trade offer.}`,
    },
  ],
};

export default o;
