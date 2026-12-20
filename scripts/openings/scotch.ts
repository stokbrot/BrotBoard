import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'scotch',
  name: 'Scotch Game',
  color: 'white',
  group: '1.e4',
  idea: 'Open the centre at once with d4 and get easy, active piece play.',
  keyIdeas: [
    'Play d4 on move three, trade on d4 and keep the knight in the centre.',
    'Against ...Nf6 trade on c6 and push e5 to chase the knight away.',
    'Against ...Bc5 develop with Be3 and c3, then Bc4 and castle.',
    'Develop fast and castle early; your pieces get active squares.',
    'After 2...Nf6 or 2...f6 take on e5: the Petrov and Damiano mistakes are easy to punish.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Mieses Variation',
      weight: 45,
      moves:
        'e4 e5 Nf3 Nc6 d4 {Opens the centre. If Black takes, you recapture with a knight and get fast development.} exd4 Nxd4 {Your knight lands on a strong central square.} Nf6 Nxc6 {Removes the best defender of the centre and doubles Black\'s pawns.} bxc6 e5 {Chases the knight and gains space. The pawn on e5 cramps Black.} Qe7 Qe2 {Defends e5 and puts the queen on the e-file in front of the knight.} Nd5 c4 {Kicks the knight away. Watch ...Ba6: the c4 pawn is then pinned to your queen.} Ba6 g3 {Defends against the pin without taking on d5. Never play cxd5 here: ...Bxe2 wins your queen.} g6 b3 {Supports c4 and prepares the bishop on b2.} Bg7 Bb2 {The bishop defends e5 and points at the long diagonal.} O-O Bg2 {Develops and keeps a pawn majority in the centre.}',
    },
    {
      kind: 'main',
      name: 'Classical with 4...Bc5',
      weight: 30,
      moves:
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 {Defends the d4 knight and develops. It keeps the bishop on c5 under control.} Qf6 c3 {Supports the knight on d4 and makes room for the queen.} Nge7 Bc4 {Aims at f7 and prepares to castle.} Ne5 Bb3 {Keeps the bishop safe and stays on the a2-g8 diagonal.}',
    },
    {
      kind: 'side',
      name: 'Black takes on d4 twice',
      weight: 8,
      moves:
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 {The queen is safe in the centre. Be ready for ...Qf6 or ...d6.} d6 Bc4 {Develops with a free hand against f7.} Nf6 Nc3 {Defends e4 and brings out the last knight.} Be7 O-O O-O Bg5 {Pins the knight on f6 and adds pressure to d6.}',
    },
    {
      kind: 'side',
      name: '3...Nxd4 (transposes)',
      weight: 4,
      moves:
        'e4 e5 Nf3 Nc6 d4 Nxd4 Nxd4 exd4 Qxd4 {Same position as the line with 4...Nxd4. The queen is active in the centre.} d6 Bc4 Nf6 Nc3 Be7 O-O O-O Bg5',
    },
    {
      kind: 'side',
      name: '3...d6',
      weight: 5,
      moves:
        'e4 e5 Nf3 Nc6 d4 d6 dxe5 {Trades off the d-pawns and simplifies. It also avoids a cramped game.} Nxe5 Nxe5 dxe5 Qxd8+ Kxd8 Bc4 {Develops with tempo on f7 and stops Black from castling soon.} Ke8 Nc3 Nf6 Bg5',
    },
    {
      kind: 'side',
      name: '4...Bb4+',
      weight: 4,
      moves:
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bb4+ c3 {Makes Black decide: the bishop is attacked and must go back.} Bc5 Nb3 {Hits the bishop with tempo and keeps your structure.} Bb6 Bd3 {Develops the bishop and prepares to castle.} Nf6 O-O O-O Bg5',
    },
    {
      kind: 'side',
      name: 'Steinitz Variation 4...Qh4',
      weight: 6,
      moves:
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nb5 {The queen attacks e4 and f2. Nb5 blocks the checks, hits c7 and aims at the pinning bishop.} Bb4+ c3 {Hits the bishop with tempo.} Qxe4+ Be2 Kd8 cxb4 {You win the bishop. The Black king is stuck on d8.} Qxb4+ N1c3 {Blocks the check, defends the knight on b5 and stays a piece up.}',
    },
    {
      kind: 'side',
      name: 'Philidor 2...d6',
      weight: 10,
      moves:
        'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 {Defends e4 and develops.} Be7 Be2 {A safe square; you castle next.} O-O O-O Re8 Bf3 {Keeps e4 protected and eyes the long diagonal.} Bf8 Re1 c6 Bg5 {Pins the knight and keeps full control of the centre.}',
    },
    {
      kind: 'side',
      name: 'Petrov 2...Nf6',
      weight: 12,
      moves:
        'e4 e5 Nf3 Nf6 Nxe5 {The Petrov mistake is easy to meet: take the pawn and keep the centre.} d6 Nf3 {Only now: the knight must retreat before you take on e4.} Nxe4 d4 {Takes the centre and develops with tempo. Do not play Qe2 here: ...Qe7 sets a trap.} d5 Bd3 {Develops and keeps e4 under pressure.} Nc6 O-O Be7 c4 {Hits d5 and the knight on e4 becomes loose.} Nb4 Be2 {Retreats and keeps the bishop safe.} O-O Nc3 Bf5 a3 {Kicks the knight.} Nxc3 bxc3 Nc6 Re1',
    },
    {
      kind: 'trap',
      name: 'Petrov Copycat',
      weight: 10,
      moves:
        'e4 e5 Nf3 Nf6 Nxe5 Nxe4 {Black copies too early. This is only a trap because of the open e-file.} Qe2 {Pins the knight on e4 to the king.} Nf6 {The knight runs. Now White has a tactic.} Nc6+ {Discovered check: the knight attacks the queen and the queen checks the king.} Be7 Nxd8 {You win the queen for a knight.}',
    },
    {
      kind: 'trap',
      name: 'Queen grabs on d4',
      weight: 8,
      moves:
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Bxd4 {Trades the bishop for the knight, but opens the d-file.} cxd4 Qxd4 {Greedy. It takes a pawn that the bishop on e3 guards.} Bxd4 {The queen is simply lost for a bishop.}',
    },
    {
      kind: 'trap',
      name: 'Philidor: knight grabs e4',
      weight: 8,
      moves:
        'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O Nxe4 {Looks like a free pawn, but the knight ends up with no support.} Nxe4 {Takes the knight. ...d5 only attacks it again, and it can retreat.} d5 Ng3 {Retreat; you are a clean piece up.}',
    },
    {
      kind: 'punish',
      name: 'Damiano Punisher',
      weight: 8,
      moves:
        'e4 e5 Nf3 f6 Nxe5 {Sacrifice a knight. After ...fxe5 the e8-h5 diagonal opens.} fxe5 Qh5+ {Check on the open diagonal.} g6 Qxe5+ {Forks the king and the rook on h8.} Qe7 Qxh8 {You win a rook and a pawn for the knight.}',
    },
    {
      kind: 'punish',
      name: 'Damiano with 4...Ke7',
      weight: 4,
      moves:
        'e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7 {Walks the king into the centre.} Qxe5+ Kf7 Bc4+ {The bishop attacks the king.} d5 Bxd5+ Kg6 h4 {Threatens h5+ with mate. You are up a piece and Black\'s king is in a mating net.}',
    },
  ],
};

export default o;
