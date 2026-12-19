import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'qgd',
  name: 'Queen’s Gambit Declined',
  color: 'black',
  group: 'vs 1.d4',
  idea: 'Hold the centre with ...e6 and ...d5. Solid and classical.',
  keyIdeas: [
    'Decline the pawn: ...e6 keeps d5 protected and your centre intact.',
    'Break the pin with ...Be7 and castle early; the light bishop is your problem piece.',
    'Free your game with ...b6 and ...Bb7, or with ...c5 at the right moment.',
    'After cxd5 exd5 you get the Exchange structure: play ...c6, ...Nf8-e6 and ...Bf5 ideas.',
    'Never grab on d5 with the wrong piece: the Bg5 pin can turn in your favour (Elephant Trap).',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Orthodox Defence',
      weight: 45,
      moves:
        'd4 d5 c4 {White offers a pawn to deflect your d-pawn.} e6 {Declining: you protect d5 and keep the centre.} Nc3 Nf6 Bg5 Be7 {Breaks the pin on the f6 knight.} e3 O-O Nf3 h6 {Asks the bishop what it wants to do.} Bh4 b6 {Prepares ...Bb7 and the exchanging idea.} cxd5 Nxd5 {Recapture with the knight so you can swap bishops.} Bxe7 Qxe7 Nxd5 exd5 {You get the Exchange-type pawn structure.} Rc1 Be6 {Develops the bad bishop and covers c8.} Qa4 c5 {Hits d4 and fights for the centre.} Qa3 Rc8 Bb5 a6 {Asks the bishop.} dxc5 bxc5 O-O Ra7 {The rook defends the seventh rank and the e7 queen.} Be2 Nd7 Nd4 Qf8 {Keeps everything protected; Black is fine.}',
    },
    {
      kind: 'main',
      name: 'Exchange Variation',
      weight: 25,
      moves:
        'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 {Opens the e-file and gives you an easy plan.} Bg5 Nbd7 {Heads for ...Nf8 and also sets the Elephant Trap on d5.} e3 Be7 Bd3 c6 {Secures d5 for good.} Qc2 O-O Nge2 Re8 {The rook supports the later ...e5 break.} O-O Nf8 {Reroutes the knight to e6 or g6, away from the pin.}',
    },
    {
      kind: 'side',
      name: 'Knight on f3 first',
      weight: 12,
      moves:
        'd4 d5 c4 e6 Nf3 Nf6 Bg5 Be7 e3 O-O Nc3 h6 {Same set-up as the Orthodox lines.} Bh4 b6 Bd3 Bb7 {The bishop eyes g2 and the long diagonal.} O-O Nbd7 Qe2 c5 {Challenges d4 now that your pieces are ready.}',
    },
    {
      kind: 'side',
      name: 'Catalan',
      weight: 10,
      moves:
        'd4 d5 c4 e6 Nf3 Nf6 g3 Be7 {Solid, and ready for ...O-O.} Bg2 O-O O-O dxc4 {Take the pawn when White has spent time on the fianchetto.} Qc2 a6 {Prepares ...b5 to keep the extra pawn.} Qxc4 b5 {Kicks the queen.} Qc2 Bb7 Bd2 Be4 {Trades the strong g2 bishop or the c2 queen with tempo.}',
    },
    {
      kind: 'side',
      name: 'Bf4 with Nc3',
      weight: 8,
      moves:
        'd4 d5 c4 e6 Nc3 Nf6 Bf4 Be7 {Calm development; the bishop on f4 does not pin anything.} e3 O-O Nf3 Nbd7 {Heads for ...c5 or ...c6 with a solid centre.} Qc2 c5 {Strikes at d4 before White gets organised.}',
    },
    {
      kind: 'side',
      name: 'London System',
      weight: 12,
      moves:
        'd4 d5 Bf4 Nf6 e3 e6 {The usual solid answer to the London.} Nf3 c5 {Hits d4 at once.} c3 Nc6 Nbd2 Bd6 {Challenges the bishop on f4.} Bg3 O-O Bd3 Qe7 {Keeps an eye on e4 and prepares ...e5 ideas.}',
    },
    {
      kind: 'side',
      name: 'Colle System',
      weight: 8,
      moves:
        'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 {Strikes the centre before White plays e4.} c3 Nc6 Nbd2 Bd6 O-O O-O e4 dxe4 {Take it; the exchanges lead to a comfortable game.}',
    },
    {
      kind: 'trap',
      name: 'Elephant Trap',
      weight: 8,
      moves:
        'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 {Looks like a free pawn, but the knight on f6 only blocks the pin.} Nxd5 {Let the queen go.} Bxd8 Bb4+ {The point: a check that also wins the queen back.} Qd2 Bxd2+ Kxd2 Kxd8 {You end a piece up.}',
    },
    {
      kind: 'trap',
      name: 'Orthodox: grabbing on d5',
      weight: 8,
      moves:
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Nxd5 {Looks like a free pawn, but my knight on f6 only stands in front of the bishop on e7.} Nxd5 {Takes the knight; if the bishop takes e7, my knight recaptures.} Bxe7 Nxe7 {The knight on d5 takes back, and I am a piece up.}',
    },
    {
      kind: 'trap',
      name: 'Exchange: Nxd5 grab',
      weight: 8,
      moves:
        'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 Be7 Bd3 c6 Qc2 O-O Nge2 Re8 Nxd5 {Wins a pawn, it seems.} Nxd5 {Takes the knight; the bishop on g5 now hangs a piece if it takes e7.} Bxe7 Rxe7 {The rook takes back, and I am a piece up.}',
    },
  ],
};

export default o;
