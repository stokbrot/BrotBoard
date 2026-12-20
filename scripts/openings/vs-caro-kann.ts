import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-caro-kann',
  name: 'Against the Caro-Kann',
  color: 'white',
  group: '1.e4',
  idea: 'Take the pawn on e4 with a knight, develop quickly and use the open lines before Black finishes his solid setup.',
  keyIdeas: [
    'After 3.Nc3 dxe4 4.Nxe4 the knight on e4 is a strong centre piece. Black has to deal with it.',
    'Against ...Bf5 kick the bishop with Ng3, then h4-h5 to gain space and win more.',
    'Against ...Nd7 play Qe2: the e7 pawn is pinned and Nd6 is mate if Black is careless.',
    'Castle long when Black plays ...e6 and ...Be7: attack the king with the h-pawn and pieces.',
    'Against odd moves (3...g6, 3...e6, 2...d6) just develop: Nf3, Bd3, castle and keep the centre.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Classical: 4...Bf5, 6.h4',
      weight: 50,
      moves: `1.e4 c6 2.d4 {Takes the centre. Black will hit it at once.} d5 3.Nc3 {Defends e4 and keeps all options open.} dxe4 4.Nxe4 {Recapture with the knight: it is active and cannot be harassed easily.}
        Bf5 5.Ng3 {The knight hits the bishop and keeps the e-file free.} Bg6 6.h4 {Threatens h5, trapping the bishop on g6. Black has to react.}
        h6 7.Nf3 {Develops and keeps an eye on e5 and the d-pawn.} Nd7 8.h5 {Gains space. The bishop has to leave g6.} Bh7 9.Bd3 {Trades the bishop that ruins your kingside plans.}
        Bxd3 10.Qxd3 e6 11.Bf4 {Develops with an attack on the c7 square and the queen side.} Ngf6 12.O-O-O {Castle long: the king is safe and the rooks look at the centre.}
        Be7 13.Kb1 {A useful waiting move off the c-file and away from checks.} O-O 14.Ne4 {Aims the knight at f6 and d6. A good square for it.}`,
    },
    {
      kind: 'main',
      name: 'Classical: 4...Nd7 with Qe2',
      weight: 30,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 {The queen pins the e7 pawn after the knight jumps. Nd6 is a threat.}
        e6 {The only good defence: it stops Nd6 for good.} 6.Nf3 {Develops. Black must still be careful about knight forks on d6.} Ngf6 7.Nxf6+ {Trade a knight. Black's pawns become weaker if he recaptures.}
        Nxf6 8.Bg5 {Pins the f6 knight. The queen on e2 already covers the e-file.} Be7 9.O-O-O {Castle long and bring the rooks to the centre; the d-file is yours.}`,
    },
    {
      kind: 'side',
      name: '4...Nf6 with exf6',
      weight: 15,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Nxf6+ {Takes the knight so Black has to damage his own pawns.} exf6 6.c3 {Gives the queen the c2 square and keeps the centre strong.}
        Bd6 7.Bd3 {Develops the bishop to a good diagonal.} O-O 8.Qc2 {Points the queen at h7 as well. Black needs to watch his king.} Re8+ 9.Ne2 {Blocks the check and develops.}
        Nd7 10.Bxh7+ {The h7 pawn is only guarded by the king, so the bishop wins it with check.} Kh8 11.Bd3 {Retreats safely. You are a clean pawn up and Black's king is uncomfortable.}`,
    },
    {
      kind: 'side',
      name: '4...Nf6 with gxf6',
      weight: 8,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Nxf6+ gxf6 {Black's pawns on f6, f7 are doubled but he gets the bishop pair open.} 6.c3 {Solid. Keeps Black out of d4 and prepares to develop.}
        Bf5 7.Nf3 {Develops.} e6 8.Be2 {A quiet square for the bishop. Castle and then play on the weak f6 pawn.}`,
    },
    {
      kind: 'side',
      name: '3...g6 (Modern-Caro)',
      weight: 10,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 g6 4.h3 {Stops ...Bg4 and keeps the bishop pair against a pin.} Bg7 5.Nf3 {Develops.} dxe4 6.Nxe4 {Same knight recapture as in the main lines.}
        Nf6 7.Bd3 {Develops with tempo on the knight.} Nxe4 8.Bxe4 {The bishop on e4 hits c6 and the queen side.} Nd7 9.O-O Nf6 10.Bd3 {Keeps the bishop and prepares c3 and Qe2.}`,
    },
    {
      kind: 'side',
      name: '3...e6 (French-like)',
      weight: 8,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 e6 4.Nf3 {Develops. You can transpose to the lines against 4...dxe4 or play on in French style.} Nf6 5.e5 {Gains space and kicks the knight away.}
        Nfd7 6.Ng5 {Aims at h7 and f7 and stops ...c5 from being easy. The knight on d7 cannot help the king.} Be7 7.h4 {Another attacker for the kingside; Black must watch for Bxe7 and Qh5.} c5 8.Qf3 {Pressures f7 and prepares Qd3 and Qg3.} O-O 9.Qd3 {Lines up with Bd3 ideas against h7 and g7.}`,
    },
    {
      kind: 'side',
      name: '2...d6 (Pirc-like)',
      weight: 6,
      moves: `1.e4 c6 2.d4 d6 3.Nf3 {A flexible developing move. Do not worry about Black's slow set-up.} Nf6 4.Nc3 {Another developing move.} Bg4 5.Be2 {Prepares to castle and stops tricks on f3.}
        e6 6.O-O Be7 7.h3 {Asks the bishop what it wants to do.} Bxf3 8.Bxf3 {The bishop pair is yours.} Nbd7 9.Be3 {Solid and prepares Qd2 and a kingside pawn push.}`,
    },
    {
      kind: 'trap',
      name: 'Smothered mate on d6',
      weight: 15,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 {Threatens Nd6 mate. The e7 pawn is pinned and the bishop on f8 is blocked.}
        Ngf6?? {Looks natural. Black attacks the knight but forgets the mating idea.} 6.Nd6# {The knight checks and nothing can capture it. Black's own pieces take every escape square.}`,
    },
    {
      kind: 'trap',
      name: 'Qe2 against a pawn move',
      weight: 8,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 h6?? {Any move except ...e6 loses to the same trick.} 6.Nd6# {The pawn on e7 is pinned and the bishop on f8 is blocked.}`,
    },
    {
      kind: 'punish',
      name: 'Bishop takes the h-pawn',
      weight: 8,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 8.h5 Bxh5? {Takes a pawn but the knight on g3 guards h5.} 9.Nxh5 {You win a bishop for a pawn.}
        Ngf6 10.Nxf6+ {Trade down when ahead. Black has no real attack.} Nxf6 11.Bd3 {Simply develop. You are a piece up.}`,
    },
    {
      kind: 'punish',
      name: 'Early queen check on a5',
      weight: 6,
      moves: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 Qa5+ {A cheap check that only loses time.} 7.Bd2 {Blocks the check and develops. The black queen has nothing to attack here and will lose more time.}
        Qd5 8.h5 {The bishop on g6 is attacked and has no good square.} Bf5 9.Nxf5 {Trades the bishop and keeps the pressure on the queen.} Qxf5 10.Nf3 {Develops. You have gained space on the kingside and Black is behind in development.}`,
    },
  ],
};

export default o;
