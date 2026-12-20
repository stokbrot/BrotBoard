import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'english',
  name: 'English Opening',
  color: 'white',
  group: 'Flank',
  idea: 'Control d5 from the side with the c-pawn, fianchetto the bishop and keep the centre flexible.',
  keyIdeas: [
    'The c-pawn fights for d5; the knight on c3 and the bishop on g2 add pressure on the light squares.',
    'Against 1...e5 you play a Sicilian with an extra tempo: the same ideas, but with the colours reversed.',
    'Castle early, then choose between d3 with e4, or a queenside pawn push with a3 and b4.',
    'Keep the d-pawn at home on d3 unless you can break with d4 on good terms.',
    'The lines are slower than 1.e4 or 1.d4. Black must find ideas of his own, so stay calm and develop.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Four Knights: 4...d5',
      weight: 30,
      moves:
        'c4 e5 Nc3 {Develops and watches d5 and e4.} Nf6 Nf3 {Attacks e5 and develops.} Nc6 g3 {Prepares Bg2, the long diagonal bishop.} d5 {Black strikes at once.} cxd5 {Removes the pawn so Black must recapture.} Nxd5 Bg2 {Puts pressure on d5 and the knight on c6.} Nb6 O-O {Castles early; the king is safe behind the g3 pawns.} Be7 d3 {Opens the bishop on c1 and supports e4 later.} O-O a3 {Prepares b4 and stops ...Bb4.} Be6 Be3 {Develops with a threat of Bxb6, and eyes the queenside.}',
    },
    {
      kind: 'main',
      name: 'Four Knights: 4...Bb4',
      weight: 25,
      moves:
        'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 {Pins the knight on c3.} Bg2 {Develops and ignores the pin.} O-O O-O e4 {Black attacks the knight on f3.} Ng5 {The knight goes to g5 and hits e4.} Bxc3 {Black trades the pinned knight.} dxc3 {Opens the queen file and eyes the e4 pawn.} h6 Nxe4 {The knight on g5 was attacked, but Black\u2019s h6 lost the e4 pawn: both recaptures work for you.} Nxe4 Bxe4 {The bishop takes with a clear extra pawn.}',
    },
    {
      kind: 'main',
      name: 'Symmetrical: 1...c5',
      weight: 20,
      moves:
        'c4 c5 Nc3 {Develops and controls d5.} Nc6 g3 {Prepares the fianchetto.} g6 Bg2 {Now the bishop looks down the long diagonal.} Bg7 Nf3 {Develops before castling.} e6 O-O Nge7 d3 {Keeps d4 under control, without committing the centre.} O-O a3 {Prepares Rb1 and b4.} Rb8 Rb1 {Supports the pawn push b4 that fights for the queenside.}',
    },
    {
      kind: 'main',
      name: 'Queen\'s Gambit Declined set-up',
      weight: 15,
      moves:
        'c4 Nf6 Nc3 {Develops and prepares e4 or g3.} e6 Nf3 {Keeps a solid centre.} d5 d4 {Now it is a normal Queen\'s Gambit Declined; take the centre.} Be7 Bg5 {Pins the knight on f6 and adds pressure on d5.} h6 Bh4 {Keeps the pin on the f6 knight.} O-O e3 {Opens the bishop on f1 and supports d4 and c4.}',
    },
    {
      kind: 'side',
      name: 'King\'s Indian set-up: 2...g6',
      weight: 12,
      moves:
        'c4 Nf6 Nc3 g6 e4 {Takes the centre while Black has not played ...d6 yet.} d6 d4 {Now White has a strong pawn centre.} Bg7 Nf3 {Develops and guards d4.} O-O Be2 {Prepares to castle and keeps the d4 pawn safe.} e5 O-O {Castle first, then decide how to meet Black\'s central break.} Nc6 d5 {Gains space and drives the knight away.} Ne7 Ne1 {Clears the way for the f-pawn and prepares Nd3.} Nd7 Be3 {Develops with a pawn break f3 in mind.} f5 f3 {Supports e4 and prepares to meet ...f4.} f4 Bf2 {Keeps the bishop safe.} g5 Nd3 {The knight heads for the queenside and the c5 square.}',
    },
    {
      kind: 'side',
      name: 'Reversed Dragon: 2...Nc6',
      weight: 8,
      moves:
        'c4 e5 Nc3 Nc6 g3 {Prepares the fianchetto.} g6 Bg2 Bg7 Nf3 {Develops and attacks e5.} d6 O-O Nf6 d3 {Keeps things flexible and stops ...e4.} O-O a3 {Prepares Rb1 and b4.}',
    },
    {
      kind: 'side',
      name: 'Symmetrical: 2...Nf6',
      weight: 10,
      moves:
        'c4 c5 Nc3 Nf6 g3 {Now the bishop heads for g2.} d5 {Black grabs the centre.} cxd5 Nxd5 Bg2 {Puts pressure on d5.} Nc7 Nf3 {Develops with an eye on e5.} Nc6 O-O e5 d3 {Controls e4 and keeps a solid centre.}',
    },
    {
      kind: 'side',
      name: 'Queen\'s Gambit move order: 1...e6',
      weight: 10,
      moves:
        'c4 e6 Nc3 d5 d4 {Takes the centre.} Nf6 Bg5 {Pins the knight and prepares to meet ...Nbd7.} Be7 e3 {Opens the bishop and holds d4.} O-O Nf3 Nbd7 Rc1 {Defends the c-pawn and prepares to meet ...c6.} c6 Bd3 {Develops the bishop and eyes h7.} dxc4 Bxc4 Nd5 Bxe7 {Trades off Black\'s good bishop and keeps the space advantage.} Qxe7 O-O Nxc3 Rxc3 {The rook recaptures and is active on the c-file.}',
    },
    {
      kind: 'side',
      name: 'Scandinavian-style: 1...d5',
      weight: 8,
      moves:
        'c4 d5 cxd5 {Takes the pawn; the queen recapture is not scary.} Qxd5 Nc3 {Gains time on the queen.} Qd8 e4 {Takes the centre.} Nf6 Nf3 e6 d4 Be7 Bd3 {Develops the bishop and eyes h7.} O-O O-O {Castles; White has more space.}',
    },
    {
      kind: 'side',
      name: 'Anglo-Dutch: 1...f5',
      weight: 8,
      moves:
        'c4 f5 g3 {Fianchetto, ready to take the long diagonal.} Nf6 Bg2 e6 Nf3 {Develops with solid control of e5.} Be7 O-O O-O d3 {A calm move; the pawn stops ...e5 and prepares Nc3.} d6 Nc3 {Develops the last minor piece.} Qe8 e4 {Take the centre.}',
    },
    {
      kind: 'side',
      name: 'Slav set-up: 1...c6',
      weight: 7,
      moves:
        'c4 c6 Nf3 {Develops and keeps options open.} d5 e3 {Prepares Nc3 and d4 for a Slav.} Nf6 Nc3 e6 d4 {Now a normal Semi-Slav.} Nbd7 Bd3 {Eyes the h7 pawn and the c4 pawn.} Bd6 O-O O-O e4 {Opens the centre when the king is safe.} dxe4 Nxe4 Nxe4 Bxe4 {The bishop is strong on e4.}',
    },
    {
      kind: 'side',
      name: 'Modern: 1...g6',
      weight: 6,
      moves:
        'c4 g6 Nc3 Bg7 d4 {Takes the centre first; e4 follows once Black commits a knight.} Nf6 e4 {Now you have the classical big centre.} d6 Nf3 {Develops and guards d4.} O-O Be2 e5 O-O',
    },
    {
      kind: 'trap',
      name: 'Queen grab on d5',
      weight: 6,
      moves:
        'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Qxd5 {This loses the queen: the knight on c3 attacks d5.} Nxd5 {Wins the queen for a knight.} Nxd5 Bg2 {The knight on d5 is attacked and White is far ahead.}',
    },
    {
      kind: 'trap',
      name: 'Greedy knight on e4',
      weight: 6,
      moves:
        'c4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O d3 d6 Nc3 Qe8 e4 fxe4 dxe4 Nxe4 {Looks like a free pawn, but the knight has no support.} Nxe4 {Wins a whole knight: nothing on e8 or e6 can take back on e4.}',
    },
  ],
};

export default o;
