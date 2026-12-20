import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-other-e4',
  name: 'Against rare replies to 1.e4',
  color: 'white',
  group: '1.e4',
  idea: 'Meet 1...d6, 1...g6, the Alekhine and the odd first moves with a big pawn centre and simple, solid development.',
  keyIdeas: [
    'Against Pirc and Modern: pawns on e4 and d4, knight on c3, bishop on e3, queen on d2 and f3. Then castle long or play Bh6 to trade the strong bishop.',
    'Against the Alekhine: the pawn on e5 chases the knight. Play d4, Nf3, Be2, castle, then c4. The centre is a target for Black, so develop calmly.',
    'Against Nc6 (Nimzowitsch): play Nf3 and take the centre; if Black pushes d5, trade pawns and develop with tempo.',
    'Against 1...b6 and 1...a6: build the e4 and d4 pawns and use the bishop on d3. Never let a bishop on b7 take a free pawn on e4.',
    'In all lines watch loose pawns on e4 and d4: defend them with pieces, and take free material when Black grabs them.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Pirc: 150 Attack',
      weight: 30,
      moves: `1.e4 d6 2.d4 {A big centre. Black will hit it with pieces from the wings.} Nf6 3.Nc3 {Defends e4 and builds the standard setup.} g6
4.Be3 {Guards d4 and prepares Qd2 and Bh6 to trade Black's best bishop.} Bg7
5.Qd2 {Connects the rooks and eyes h6.} O-O
6.f3 {Supports e4 and the centre, and gives the bishop on e3 a safe home.} c6
7.Nge2 {The knight leaves the f-pawn free and can go to g3 later.} Nbd7
8.Bh6 {Trades the dark-square bishop, so Black's king loses its main defender.} Bxh6
9.Qxh6 {The queen is on the h-file and threatens ideas like h4-h5.} b5
10.Ng3 {The knight heads to the kingside attack and covers e4 and h5.}`,
    },
    {
      kind: 'main',
      name: 'Modern 1...g6',
      weight: 22,
      moves: `1.e4 g6 2.d4 Bg7 3.Nc3 {Develop and defend e4. No hurry.} d6
4.Be3 a6 5.Qd2 {Same setup as against the Pirc.} b5
6.f3 {Keeps e4 safe against ...Nf6 and ...Bb7.} Nd7
7.Nge2 {Develops without blocking the f-pawn, and keeps Bh6 and Ng3 for later.} Bb7
8.d5 {Gains space and cuts the long diagonal of the bishop on b7.} c6
9.dxc6 {Opens lines while Black has not castled.} Bxc6
10.Nd4 {A strong central knight that hits the bishop on c6 and the b5 pawn.}`,
    },
    {
      kind: 'main',
      name: 'Alekhine: 4...Bg4',
      weight: 18,
      moves: `1.e4 Nf6 2.e5 {Attacks the knight. Black has to move it again.} Nd5
3.d4 {Take the whole centre. Black hopes to attack it later.} d6
4.Nf3 {The calm, solid way: develop and keep the pawn on e5 protected.} Bg4
5.Be2 {Prepares castling. Black will have to decide about Bxf3.} e6
6.O-O Be7
7.c4 {Kicks the knight again and gains space.} Nb6
8.Nc3 {Now every piece protects the centre.} O-O
9.Be3 {Guards d4. Develop everything, then think about c5 or h3.}`,
    },
    {
      kind: 'main',
      name: 'Alekhine: 4...g6',
      weight: 8,
      moves: `1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 g6
5.Bc4 {Hits the knight, which must run to b6.} Nb6
6.Bb3 {The bishop stays on the strong diagonal aimed at f7.} Bg7
7.Qe2 {Defends e5 and prepares to castle.} Nc6
8.O-O O-O
9.h3 {Stops ...Bg4 and prepares the plan with Re1 or c3.}`,
    },
    {
      kind: 'side',
      name: 'Pirc: 4...c6 (Pirc with ...b5)',
      weight: 10,
      moves: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 c6
5.Qd2 Bg7
6.f3 b5
7.Nge2 {Solid. The knight can still go to g3.} Nbd7
8.Bh6 O-O
9.Bxg7 Kxg7
10.Ng3 {Covers e4 and h5. Black has weakened the queenside, so go slowly.}`,
    },
    {
      kind: 'side',
      name: 'Pirc: 3...e5',
      weight: 7,
      moves: `1.e4 d6 2.d4 Nf6 3.Nc3 e5
4.Nf3 {Develop first. Trading queens with dxe5 gives White nothing.} Nbd7
5.Bc4 Be7
6.O-O O-O
7.Qe2 {Supports e4 and prepares Rd1 or a4.} c6
8.a4 {Stops ...b5 and keeps the bishop on its diagonal.}`,
    },
    {
      kind: 'side',
      name: 'Alekhine: 4...dxe5',
      weight: 8,
      moves: `1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 dxe5
5.Nxe5 {Take back with a knight; it centralises and nothing hangs.} c6
6.Be2 Nd7
7.Nxd7 {Trade a defender of Black's centre.} Bxd7
8.O-O e6
9.c4 {Kicks the knight again.} Nb6
10.Nc3 {Develop. Black is solid but passive; White has more space.}`,
    },
    {
      kind: 'side',
      name: 'Alekhine: 4...Nc6',
      weight: 5,
      moves: `1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Nc6
5.c4 {Kick the knight at once. If it goes to b6 White has more space.} Nb6
6.exd6 {Opens the e-file and removes Black's d-pawn from the centre.} exd6
7.Nc3 Be7
8.Be3 {Solid and natural. Keep an eye on d4, Black wants ...Bf5 and ...O-O.}`,
    },
    {
      kind: 'side',
      name: 'Nimzowitsch 1...Nc6 2...d5',
      weight: 10,
      moves: `1.e4 Nc6 2.Nf3 {Develop and protect e4. Do not rush to play d4.} d5
3.exd5 Qxd5
4.Nc3 {Gains a tempo on the queen.} Qa5
5.d4 {Takes the centre while the queen is out of play.} Nf6
6.Bd2 {Unpins the knight on c3 and takes the queen's pressure away from it.} Bg4
7.d5 {Hits the knight on c6 and gains space while Black is behind in development.} Nxd5
8.Nb5 {Attacks c7 with the queen on a5 loose, and threatens Nxc7+ ideas.} Qb6
9.c4 {Kicks the knight away from the centre and opens the centre for your bishops.} Bxf3
10.gxf3 {The doubled f-pawns are ugly, but the knight on d5 is under attack and Black\'s king is exposed.} O-O-O
11.cxd5 {Wins the knight. Black has little to show for it.}`,
    },
    {
      kind: 'side',
      name: '1...b6 (Owen)',
      weight: 7,
      moves: `1.e4 b6 2.d4 Bb7
3.Bd3 {Defends e4 against the bishop on b7 and aims at the kingside.} Nf6
4.Qe2 {Another defender for e4. Black has to be careful with ...Nxe4.} e6
5.Nf3 Be7
6.c4 {Big centre: pawns on c4, d4 and e4. Black has little space.} O-O
7.O-O c5
8.d5 {Gains space; the bishop on b7 is cut off.} d6
9.Nc3 {Develops. White has a big space advantage and a simple plan: Rd1 and Bf4.}`,
    },
    {
      kind: 'side',
      name: '1...a6 (St. George)',
      weight: 5,
      moves: `1.e4 a6 2.d4 b5
3.Bd3 {Develop and defend e4. The b5 pawn can become a target.} Bb7
4.Nf3 {Both centre pawns are protected now.} e6
5.O-O Nf6
6.Re1 d6
7.a4 {Hits the b5 pawn and opens lines against Black's queenside.} b4
8.Nbd2 {Heads to c4 or e4. White is much better developed.}`,
    },
    {
      kind: 'trap',
      name: 'Greedy bishop on g7',
      weight: 6,
      moves: `1.e4 g6 2.d4 Bg7 3.Nc3 Bxd4 {Grabs d4, but the queen guards it.}
4.Qxd4 {Black only took a pawn. The queen takes the bishop, so White is up a piece for a pawn.} Nf6
5.Nf3 {Develop calmly. The extra piece will win the game.} O-O
6.Bg5 {Pins the knight and keeps developing.}`,
    },
    {
      kind: 'trap',
      name: 'Greedy bishop on b7',
      weight: 8,
      moves: `1.e4 b6 2.d4 Bb7
3.Bd3 Bxe4 {Grabs e4, but the bishop on d3 guards it.}
4.Bxe4 {A bishop for a pawn. White is a piece up.} Nf6
5.Bd3 {Retreats with tempo and keeps the extra piece.} e6`,
    },
    {
      kind: 'trap',
      name: 'Greedy bishop on b7 in the St. George',
      weight: 6,
      moves: `1.e4 a6 2.d4 b5
3.Bd3 Bb7
4.Nf3 Bxe4 {Grabs e4, but the bishop on d3 guards it.}
5.Bxe4 {Same mistake as in the Owen: a bishop for a pawn.} Nf6
6.Bd3 {Retreat. White is a clean piece up.} e6`,
    },
    {
      kind: 'punish',
      name: 'Pirc: ...Nxd4 grab',
      weight: 6,
      moves: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 O-O
6.f3 Nc6
7.Nge2 {Black attacks d4 but it is well defended.} Nxd4
8.Nxd4 {Black took one pawn but loses a knight.} e5
9.Nb3 {The knight retreats safely and White stays a piece up.} Qe7
10.O-O-O {Development finished; the extra knight decides the game.}`,
    },
    {
      kind: 'punish',
      name: 'Nimzowitsch: ...Nxe5',
      weight: 8,
      moves: `1.e4 Nc6 2.Nf3 Nf6
3.e5 {Attacks the knight; Black must retreat it.} Nxe5
4.Nxe5 {Black lost a knight for a pawn.} d6
5.Nf3 {The knight steps back and White is a clean piece up.}`,
    },
  ],
};

export default o;
