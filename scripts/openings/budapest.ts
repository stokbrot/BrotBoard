import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'budapest',
  name: 'Budapest Gambit',
  color: 'black',
  group: 'vs 1.d4',
  idea: 'Black sacrifices the e-pawn with ...e5 and ...Ng4 to win it back, getting fast development and tricks against careless White players.',
  keyIdeas: [
    'After 3.dxe5 Ng4 Black wins the pawn back with ...Nc6 and ...Ngxe5 (or ...Nxe5 after 4.e4).',
    'The bishop check ...Bb4+ and the queen on e7 put pressure on e5, d3 and the c3-square.',
    'Black has the bishop pair idea and fast development; White has a small edge but many ways to go wrong.',
    'Watch for the smothered mate on d3 when White takes the bishop on b4 with the a-pawn.',
    'Do not rush ...Nxf2 or ...Bxf2+ unless the tactic is concrete: the gambit works by development, not by luck.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Bf4 and Nf3: Bb4+ with Qe7',
      weight: 45,
      moves: `1.d4 Nf6 2.c4 {White takes space.} e5 {The Budapest: Black offers a pawn for quick play.}
        3.dxe5 Ng4 {The knight hits e5 and prepares to win the pawn back.}
        4.Bf4 {The most common defence of the pawn.} Nc6 {Adds a second attacker on e5.}
        5.Nf3 Bb4+ {Check: it pulls a knight away from the centre.}
        6.Nbd2 Qe7 {The queen adds a third attacker on e5 and eyes d3.}
        7.e3 {The safe way to get the pieces out.} Ngxe5 {Wins the pawn back.}
        8.Nxe5 Nxe5 9.Be2 Bxd2+ {Removes a defender and keeps the bishop pair from mattering.}
        10.Qxd2 d6 {Solid: the knight on e5 is safe and Black opens the c8-bishop.}
        11.O-O O-O {King safe; Black is fine, with an active knight on e5.}`,
    },
    {
      kind: 'main',
      name: 'Nf3 move order',
      weight: 25,
      moves: `1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.Nf3 Nc6 {Same set-up: attack e5 and wait for White to commit.}
        5.Bf4 Bb4+ 6.Nbd2 Qe7 7.e3 Ngxe5 8.Nxe5 Nxe5 9.Be2 Bxd2+ 10.Qxd2 d6 11.O-O O-O`,
    },
    {
      kind: 'main',
      name: '4.e4 Nxe5 5.f4',
      weight: 15,
      moves: `1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.e4 {White grabs the centre.} Nxe5 {Takes the pawn with the knight; the e4 pawn is not under fire.}
        5.f4 {Kicks the knight away.} Nec6 {The knight goes to c6, where it blocks nothing and keeps d4 and e5 covered.}
        6.Nf3 Bb4+ {Check makes White decide how to block.}
        7.Nc3 d6 {Controls e5 and opens the bishop; Black is solid and can castle next.}`,
    },
    {
      kind: 'side',
      name: '4.e3 Nxe5',
      weight: 10,
      moves: `1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.e3 {White tries to hit the knight with h3 later.} Nxe5 {Wins the pawn back at once.}
        5.Nc3 Bb4 {Pins the knight and hits e1-a5 diagonal ideas.}
        6.Qc2 Nbc6 {Develops and protects the knight on e5; the bishop on b4 is also guarded.}
        7.a3 Bxc3+ 8.Qxc3 O-O {Black has a safe king and easy development.}`,
    },
    {
      kind: 'side',
      name: '2.Nf3 (no c4)',
      weight: 15,
      moves: `1.d4 Nf6 2.Nf3 d5 {Without c4 there is no gambit: Black takes a solid centre.}
        3.Bf4 e6 4.e3 Bd6 {Offers to trade White's good bishop.} 5.Bg3 O-O`,
    },
    {
      kind: 'side',
      name: '2.Bg5 (no c4)',
      weight: 10,
      moves: `1.d4 Nf6 2.Bg5 Ne4 {Hits the bishop.} 3.Bf4 d5 {A solid centre.} 4.e3 c5 {Challenges the centre.} 5.c3 Nc6`,
    },
    {
      kind: 'side',
      name: '2.Bf4 (no c4)',
      weight: 10,
      moves: `1.d4 Nf6 2.Bf4 d5 3.e3 e6 4.Nf3 Bd6 {Trades off White's strong bishop.} 5.Bg3 O-O`,
    },
    {
      kind: 'trap',
      name: 'Kieninger Trap',
      weight: 15,
      moves: `1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.Bf4 Nc6 5.Nf3 Bb4+ 6.Nbd2 Qe7
        7.a3 {Looks natural: it attacks the bishop.} Ngxe5 {Ignores the attack; the knights and queen aim at d3.}
        8.axb4 {This loses: nothing guards d3 now.} Nd3# {Smothered mate: the king is boxed in by its own pieces.}`,
    },
  ],
};

export default o;
