import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'queens-gambit',
  name: 'Queen’s Gambit',
  color: 'white',
  group: '1.d4',
  idea: 'Offer the c-pawn to pull Black’s centre pawn away, then build a big centre with Nc3, Nf3 and e3.',
  keyIdeas: [
    'The c-pawn is a lure: Black cannot keep the pawn for free, and White gets the better centre.',
    'Develop Nc3 and Nf3, castle early, and meet ...dxc4 by simply taking the pawn back with the bishop.',
    'In the Queen’s Gambit Declined, pin the f6 knight with Bg5 and keep a solid e3 pawn.',
    'Typical breaks: cxd5 to open the c-file, and e4 once your pieces are ready.',
    'Do not grab on d5 with the knight when Black has a bishop on b4 ready: that is the Elephant Trap.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'QGD: Tartakower with ...b6',
      weight: 30,
      moves:
        '1.d4 d5 2.c4 {Offers a pawn. If Black takes, you win it back and keep the centre.} e6 3.Nc3 {Adds pressure on d5.} Nf6 4.Bg5 {Pins the knight to the queen and adds to the pressure on d5.} Be7 5.e3 {Solid: supports d4 and c4 and opens the bishop on f1.} O-O 6.Nf3 {Develops and guards d4.} h6 7.Bh4 {Keep the pin; the bishop is safe on h4.} b6 {The Tartakower set-up, ready for ...Bb7.} 8.cxd5 {Opens the c-file and takes away a defender of the pinned knight.} Nxd5 9.Bxe7 {Trades off the dark bishop before Black can free his game.} Qxe7 10.Nxd5 {Trades another piece to ease the cramped feeling.} exd5 11.Rc1 {Takes the open c-file and prepares Qa4 ideas.} Be6 12.Qa4 {Attacks the c-pawn and the a7 pawn at once.} c5 13.Qa3 {Hits the pawn on c5 from the side.} Rc8 14.Bb5 {Blocks the c-file for Black and eyes the e8 square.} a6 15.dxc5 bxc5 16.O-O {King safe; Black has an isolated pawn on d5.} Ra7 17.Be2 {Retreat the bishop and bring the knight to d4.} Nd7 18.Nd4 {The knight lands in the centre and hits the e6 bishop.}',
    },
    {
      kind: 'main',
      name: 'QGD: Orthodox with ...Nbd7',
      weight: 20,
      moves:
        '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7 {The classic Orthodox set-up; Black plans ...c6 and ...dxc4.} 7.Rc1 {Prepares to meet ...dxc4 with Bxc4 and keeps the rook on the c-file.} c6 8.Bd3 {Waits: after ...dxc4 the bishop takes back with tempo.} dxc4 9.Bxc4 {Wins the pawn back and attacks the centre.} Nd5 {Black trades pieces to relieve the pin.} 10.Bxe7 Qxe7 11.O-O Nxc3 12.Rxc3 {The rook recaptures and stays active on the open file.} e5 13.Qc2 {Guards e4 and keeps the rook on c3 protected.}',
    },
    {
      kind: 'main',
      name: 'Slav: 4...dxc4',
      weight: 20,
      moves:
        '1.d4 d5 2.c4 c6 {The Slav: Black supports d5 and keeps the bishop free.} 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 {Stops ...b5 so Black cannot keep the pawn.} Bf5 6.e3 {Opens the bishop on f1 to take back on c4.} e6 7.Bxc4 {Pawn recovered. Your pieces are active.} Bb4 8.O-O Nbd7 9.Qe2 {Prepares e4, the central break.} Bg6 10.e4 {The centre pawn comes forward; Black’s bishop cannot hold e4.} O-O 11.Bd3 {Eyes g6 and guards e4.}',
    },
    {
      kind: 'main',
      name: 'Queen’s Gambit Accepted',
      weight: 15,
      moves:
        '1.d4 d5 2.c4 dxc4 {Black takes the pawn, but cannot hold it for long.} 3.e3 {Prepares to take back on c4 with the bishop.} Nf6 4.Bxc4 {Pawn recovered with a developing move.} e6 5.Nf3 c5 6.O-O {Castle first, then decide the centre.} a6 7.Qe2 {Prepares Rd1 and supports a possible e4.} b5 8.Bb3 {Keeps the bishop pointing at f7.} Bb7 9.Rd1 {The rook eyes the d-file and the queen on d8.}',
    },
    {
      kind: 'side',
      name: 'Semi-Slav setup (…c6 and …e6)',
      weight: 12,
      moves:
        '1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6 {Black builds a solid centre and delays the c8 bishop.} 5.e3 {Solid and flexible.} Nbd7 6.Bd3 {Prepares to castle and push e4.} Bd6 7.O-O O-O 8.e4 {The break: Black must decide.} dxe4 9.Nxe4 {Trade into a position where your pieces are active.} Nxe4 10.Bxe4 Nf6 11.Bc2 {Keeps the bishop on the long diagonal.}',
    },
    {
      kind: 'side',
      name: 'Chigorin Defence 2...Nc6',
      weight: 8,
      moves:
        '1.d4 d5 2.c4 Nc6 {The Chigorin: Black develops fast and ignores the centre.} 3.Nf3 {Develops and stops ...e5 ideas in their tracks.} Bg4 4.cxd5 {Takes the centre pawn before Black’s pieces get out.} Bxf3 5.gxf3 {Your pawns are doubled but you own the bishop pair.} Qxd5 6.e3 {Solid: guards d4 and opens the bishop.} e5 7.Nc3 {Hits the queen with a developing move.}',
    },
    {
      kind: 'side',
      name: 'Albin Countergambit 2...e5',
      weight: 8,
      moves:
        '1.d4 d5 2.c4 e5 {The Albin Countergambit: Black gives a pawn for quick play.} 3.dxe5 d4 4.Nf3 {Develops and prepares to win the d4 pawn. Do not play e3.} Nc6 5.g3 {Fianchetto the bishop: it looks down at the long diagonal and protects c4.} Be6 6.Nbd2 {Guards the knight and the c4 pawn.} Qd7 7.Bg2 {Develops and pressures the long diagonal.} O-O-O 8.O-O {King safe; you keep the extra pawn.}',
    },
    {
      kind: 'trap',
      name: 'Greedy Gambit Accepted',
      weight: 10,
      moves:
        '1.d4 d5 2.c4 dxc4 3.e3 b5 {Black tries to hold the pawn with ...b5.} 4.a4 {Attacks the pawn that holds the chain together.} c6 5.axb5 cxb5 {Natural, but it opens the long diagonal.} 6.Qf3 {The queen hits the rook on a8 and f7.} Bb7 {A natural defence.} 7.Qxb7 {Wins the bishop for free: it is not guarded.} Nd7 8.Qxa8 {The rook falls as well.}',
    },
    {
      kind: 'punish',
      name: 'Chigorin: queen grabs d4',
      weight: 6,
      moves:
        '1.d4 d5 2.c4 Nc6 3.Nf3 Bg4 4.cxd5 Bxf3 5.gxf3 Qxd5 6.e3 Qxd4 {This loses the queen: the d4 pawn is guarded by e3 and by the queen.} 7.exd4 {Wins the queen for a pawn.} Nxd4 8.Qxd4 {And the knight too.}',
    },
    {
      kind: 'punish',
      name: 'Baltic: queen on d5',
      weight: 6,
      moves:
        '1.d4 d5 2.c4 Bf5 {The Baltic: the bishop comes out before ...e6.} 3.cxd5 Qxd5 {Taking back is fine for Black, but it leaves the queen exposed.} 4.Nc3 {Hits the queen with a developing move.} Qxd4 {Greedy: it loses the queen.} 5.Qxd4 {The queen is guarded by nothing.}',
    },
    {
      kind: 'avoid',
      name: 'Elephant Trap: do not grab on d5',
      weight: 8,
      moves:
        '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 {The knight on d7 and the pin on f6 invite Nxd5.} 6.e3 {Do not play Nxd5?? Nxd5 7.Bxd8 Bb4+ and Black wins back the queen with a piece more.} c6 7.Bd3 Be7 8.Qc2 O-O 9.Nf3 Re8 10.O-O {A solid Exchange structure; your king is safe and you have a minority attack ahead.}',
    },
    {
      kind: 'avoid',
      name: 'Lasker Trap: do not play e3 in the Albin',
      weight: 6,
      moves:
        '1.d4 d5 2.c4 e5 3.dxe5 d4 4.Nf3 {Develop the knight. Do not play 4.e3?? Bb4+ 5.Bd2 dxe3 6.Bxb4 exf2+ 7.Ke2 fxg1=N+ and Black wins.} Bb4+ 5.Bd2 {Safe block.} Bxd2+ 6.Nbxd2 Nc6 7.g3 Nge7 8.Bg2 {Your bishop and extra pawn give you the better game.}',
    },
  ],
};

export default o;
