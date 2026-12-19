import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-london',
  name: 'Against the London System',
  color: 'black',
  group: 'vs 1.d4',
  idea: 'Meet the London with a classical ...d5, ...Nf6, ...c5, ...Nc6 setup and hit the centre before White gets comfortable.',
  keyIdeas: [
    'Play ...d5, ...Nf6, ...c5 and ...Nc6: the pawn on d4 gets pressure at once and the London bishop has no target.',
    'Put the bishop on d6 (or f5 against slow setups) and castle early; trade the London bishop when it helps.',
    '...b6 and ...Bb7 aim at the long diagonal; ...Qb6 is a good extra when b2 is loose.',
    'Watch for Ne5 and Qh5 ideas against your king, and do not leave c7 loose when White can land a knight on b5.',
    'Break with ...cxd4 or ...e5 once your pieces are ready; do not drift without a pawn break.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Main London: e3, c3, Nbd2, Bd3',
      weight: 50,
      moves: `1.d4 d5 2.Bf4 {The London bishop comes out before ...e6 can lock it in.} Nf6 {Develops and controls e4.}
3.e3 c5 {Hits d4. Against the London this is the cleanest way to fight for the centre.}
4.c3 Nc6 {Adds a second attacker on d4 and keeps the queen free.}
5.Nd2 e6 {Opens the bishop and keeps a solid centre.}
6.Ngf3 Bd6 {Challenges the London bishop. If it takes, I recapture with the queen.}
7.Bg3 O-O {King safe. White's bishop keeps the diagonal but my pieces are active.}
8.Bd3 b6 {Prepares ...Bb7 and ...Qc7 or ...Qe7, aiming at the long diagonal.}
9.O-O Bb7 {All my pieces point at the centre. Later: ...Qc7 or ...Ne4 and ...cxd4.}`,
    },
    {
      kind: 'side',
      name: 'White trades on d6',
      weight: 20,
      moves: `1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6
7.Bxd6 {White gives up the London bishop for mine.} Qxd6 {The queen recaptures and eyes the kingside and the d4 pawn.}
8.Bd3 b6 {Same plan: a bishop on b7 hits the long diagonal.}
9.O-O Bb7
10.Re1 {Prepares e4.} O-O {Castle, then ...Rac8 and ...cxd4 as needed.}`,
    },
    {
      kind: 'side',
      name: 'Move order with Nf3 first',
      weight: 20,
      moves: `1.d4 d5
2.Nf3 Nf6 {White delays the bishop; I still reach the same setup.} 3.Bf4 c5 4.e3 Nc6 5.c3 e6 6.Nbd2 Bd6 {Same setup: it transposes to the main line.}
7.Bg3 O-O 8.Bd3 b6`,
    },
    {
      kind: 'side',
      name: 'Early Qb3',
      weight: 10,
      moves: `1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6
5.Qb3 {White hits b7 and prepares to challenge my queen.} Qb6 {Offers the queen trade; b7 is protected and I get the a-file.}
6.Qxb6 axb6 {The a-file opens for my rook and my pawns stay healthy.}
7.Nd2 e6 8.Ngf3 Bd6 {Develops with tempo on the London bishop.}`,
    },
    {
      kind: 'side',
      name: 'Jobava London: Nc3',
      weight: 15,
      moves: `1.d4 d5 2.Bf4 Nf6 3.Nc3 {The Jobava setup: White wants Nb5 and quick attacks.} c5 {Gets the c-pawn off c7, so Nb5-c7 tricks are less dangerous.}
4.e3 Nc6 5.Nf3 Bf5 {Develops the bishop outside the pawn chain.}
6.Bd3 Bxd3 {Trades off White's good bishop.} 7.Qxd3 e6 8.O-O Bd6 9.Bxd6 Qxd6 {A balanced structure. Plan: ...O-O and ...cxd4 or ...e5.}`,
    },
    {
      kind: 'side',
      name: 'Exchange on c5',
      weight: 8,
      moves: `1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.dxc5 {White grabs the pawn.} e6 {I get a lead in development and win the pawn back with ...Bxc5.}
5.Nf3 Bxc5 6.c3 Nc6 {Natural development: ...O-O and ...e5 next.}
7.Nbd2 O-O`,
    },
    {
      kind: 'punish',
      name: 'Nb5 and Nc7+ fork misses',
      weight: 5,
      moves: `1.d4 d5 2.Bf4 Nf6 3.Nc3 c5 4.e3 Nc6 5.Nf3 Bf5
6.Nb5 {White threatens Nc7+ with the queen and rook on the fork.} Rc8 {Covers c7 with the rook.}
7.Nc7+ {The fork looks tempting but fails.} Rxc7 {This wins the knight.} 8.Bxc7 Qxc7 {I win a bishop and knight for a rook.}`,
    },
    {
      kind: 'avoid',
      name: 'Beware of Nb5 and c7',
      weight: 8,
      moves: `1.d4 d5 2.Bf4 Nf6 3.Nc3 c5 4.e3 Nc6 5.Nf3 Bf5
6.Nb5 Rc8 {After Nb5 do not play ...e6 or ...a6. ...Rc8 keeps c7 defended, so Nc7+ loses.}
7.Nc7+ Rxc7 8.Bxc7 Qxc7`,
    },
  ],
};

export default o;
