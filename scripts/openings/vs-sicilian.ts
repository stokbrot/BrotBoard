import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-sicilian',
  name: 'Against the Sicilian (Alapin)',
  color: 'white',
  group: '1.e4',
  idea: 'Answer the Sicilian with 2.c3 and build a big pawn centre with d4 before Black can use the c-file.',
  keyIdeas: [
    'After 2.c3 White threatens d4. If Black takes on d4, recapture with the c-pawn and keep the centre.',
    'Against 2...d5 take on d5 and play d4; against 2...Nf6 push e5 and then d4, so the knight must run.',
    'Develop with Nf3, Be2 and O-O. The bishop on e3 and a rook on c1 or d1 fight against the isolated d-pawn ideas.',
    'Typical structure: pawns on d4 and e5/e4 against Black pieces on c6, d6 or f5. Keep your pieces active.',
    'Do not move the queen early. Most traps are about Black grabbing a pawn and losing time or material.',
  ],
  lines: [
    {
      kind: 'main',
      name: '2...d5 3.exd5 Qxd5 4.d4 Nf6',
      weight: 45,
      moves:
        '1.e4 c5 2.c3 {The Alapin. White prepares d4 and a strong pawn centre.} d5 3.exd5 {Take the pawn first. Black must recapture and the queen comes out early.} Qxd5 4.d4 {Hit the c5 pawn and the centre. The queen has no good square.} Nf6 5.Nf3 {Develops and defends d4.} Bg4 6.Be2 {Keeps the knight safe from a pin and prepares to castle.} e6 7.h3 {Ask the bishop now; if it takes on f3 I recapture with the bishop.} Bh5 8.O-O Nc6 9.Be3 {Defends d4 and gets ready for Nbd2 or Nc3.} cxd4 10.cxd4 {Recapture with the pawn. The centre stays strong.} Bb4 11.Nc3 {Hits the queen and brings the last knight into play.}',
    },
    {
      kind: 'main',
      name: '2...Nf6 3.e5 Nd5 4.d4',
      weight: 25,
      moves:
        '1.e4 c5 2.c3 Nf6 3.e5 {Attacks the knight and gains space.} Nd5 4.d4 {Strike the centre. Black has to take or pressure d4.} cxd4 5.Nf3 {Develops and attacks d4 again. White is fine with a pawn sacrifice.} Nc6 6.cxd4 {Now White has a big centre again.} d6 7.Bc4 {Attacks the knight on d5 and aims at f7.} Nb6 8.Bb3 {Keeps the bishop on the diagonal.} dxe5 9.Nxe5 {Take back with the knight; it also attacks c6.} Nxe5 10.dxe5 {The d-file opens and the queens come off.} Qxd1+ 11.Kxd1 {The king is safe on d1 in this endgame. White has more space.}',
    },
    {
      kind: 'side',
      name: '2...d5 3.exd5 Qxd5 4.d4 e6',
      weight: 15,
      moves:
        '1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 e6 {A solid choice.} 5.Nf3 {Same plan: develop and keep d4 protected.} Nf6 6.Be2 Nc6 7.O-O cxd4 8.cxd4 {Pawn recapture. The d4 pawn gives White space.} Be7 9.Nc3 {Hits the queen and wins time.} Qd6 10.Be3 {Defends d4 and gets ready for Rc1 and Nb5 ideas.}',
    },
    {
      kind: 'side',
      name: '2...d5 3.exd5 Nf6',
      weight: 10,
      moves:
        '1.e4 c5 2.c3 d5 3.exd5 Nf6 {Black plays for a gambit. The pawn is not so easy to win back.} 4.Bb5+ {Check first, then develop the bishop.} Bd7 5.Bc4 {Keeps an eye on d5 and f7.} b5 6.Bb3 {Keeps the bishop on the diagonal. If Black takes on d5, the bishop on d7 blocks the queen and the knight is lost.} Bf5 {Best. Black develops and keeps the c4 push in reserve.} 7.d4 {Takes the centre while Black has not castled.} c4 {Gains space and hits the bishop.} 8.Bc2 {Trades off the bishop on f5 and keeps the bishop pair out of trouble.} Bxc2 9.Qxc2 {The queen is active and the d5 pawn is hard for Black to take back.}',
    },
    {
      kind: 'side',
      name: '2...e6 3.d4 d5',
      weight: 10,
      moves:
        '1.e4 c5 2.c3 e6 3.d4 d5 4.e5 {The French Advance with an extra c3. Black has less counterplay.} Nc6 5.Nf3 Qb6 {Hits the d4 pawn.} 6.Be2 {Develop calmly and let Black take on d4.} cxd4 7.cxd4 Nge7 8.Nc3 {The knight defends d4 and prepares Na4 to hit the queen.}',
    },
    {
      kind: 'side',
      name: '2...d6 3.d4',
      weight: 6,
      moves:
        '1.e4 c5 2.c3 d6 3.d4 Nf6 4.Bd3 {Defends e4 without blocking the c-pawn.} Nc6 5.Nf3 Bg4 6.d5 {Hits the knight on c6 and wins space; Black has to trade or lose time.} Bxf3 7.Qxf3 {The queen takes back and aims at b7 and f7.} Ne5 8.Bb5+ {Check wins a tempo and Black\'s knight is pinned in front of the king.} Ned7 9.Qe2 {Protects the bishop and prepares O-O.}',
    },
    {
      kind: 'side',
      name: '2...Nc6 3.d4',
      weight: 6,
      moves:
        '1.e4 c5 2.c3 Nc6 3.d4 cxd4 4.cxd4 d5 5.e5 {Closes the centre. White keeps more space.} Bf5 6.Nc3 e6 7.Nf3 Nge7 8.Bd3 {Offer the bishop trade; it removes the best black piece.} Bxd3 9.Qxd3 {The queen is safe and White has the better pawn structure.}',
    },
    {
      kind: 'side',
      name: '2...g6 3.d4',
      weight: 4,
      moves:
        '1.e4 c5 2.c3 g6 3.d4 cxd4 4.cxd4 d5 5.e5 {Again the pawn on e5 gives space and cuts off the g7 bishop later.} Nc6 6.Nc3 Bg7 7.h3 {Stops ...Bg4 and ...Ng4 and prepares Nf3 with a solid centre.}',
    },
    {
      kind: 'side',
      name: '2...e5 3.Nf3',
      weight: 5,
      moves:
        '1.e4 c5 2.c3 e5 3.Nf3 Nc6 4.d4 {Open the centre. White is better developed.} cxd4 5.cxd4 exd4 6.Nxd4 Nxd4 7.Qxd4 {The queen is active in the centre.} Nf6 8.Nc3 {Defends e4 and develops.}',
    },
    {
      kind: 'trap',
      name: 'Gambit: ...Nxd5 loses a piece',
      weight: 6,
      moves:
        '1.e4 c5 2.c3 d5 3.exd5 Nf6 4.Bb5+ Bd7 5.Bc4 b5 6.Bb3 Nxd5 {Looks like a pawn back, but the bishop on b3 hits d5 and the bishop on d7 blocks the queen.} 7.Bxd5 {Takes the knight. Black has no good recapture.} Bc6 {Black tries to win the bishop.} 8.Bxc6+ {Gets the bishop out of danger with check.} Nxc6 9.Ne2 {You are a clean piece up. Develop and castle.}',
    },
    {
      kind: 'trap',
      name: 'Queen grabs d4 after Bxf3',
      weight: 5,
      moves:
        '1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 Bg4 6.Be2 Bxf3 {Black takes the knight.} 7.Bxf3 {Attacks the queen at once.} Qxd4 {Greedy. Black takes the pawn.} 8.cxd4 {The pawn on c3 can take the queen. White wins a queen for a pawn.}',
    },
    {
      kind: 'punish',
      name: 'Queen takes on d4',
      weight: 8,
      moves:
        '1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 Qxd4 {This loses the queen. The pawn on d4 is protected by the c3 pawn.} 5.cxd4 {White wins the queen for a pawn.}',
    },
    {
      kind: 'punish',
      name: 'Knight hops to b6 too early',
      weight: 6,
      moves:
        '1.e4 c5 2.c3 Nf6 3.e5 Nd5 4.d4 cxd4 5.Nf3 Nc6 6.cxd4 Nb6 {Looks natural, but the knight leaves the centre and cannot come back.} 7.d5 {Attacks the knight on c6 and gains space with tempo.} Nb4 8.Nc3 {Develops and keeps an eye on b5 and e4. The knight on b4 has no support.} e6 9.d6 {A pawn on d6 cramps Black badly and the knight on b4 is out of play.}',
    },
  ],
};

export default o;
