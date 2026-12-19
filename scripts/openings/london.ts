import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'london',
  name: 'London System',
  color: 'white',
  group: '1.d4',
  idea: 'A simple setup that works against almost everything: bishop out first, then e3, Nf3, c3, Nbd2 and Bd3.',
  keyIdeas: [
    'Bring the bishop to f4 before you play e3, so it is never locked in.',
    'Build the same pawn triangle every game: d4, e3 and c3. It is solid and easy to remember.',
    'Develop Nf3, Nbd2, Bd3, castle, then aim for e4 or an attack on the kingside.',
    'Watch b2: against ...c5 and ...Qb6 you must answer with c3 and Qb3 (or Qc1), never leave it hanging.',
    'If Black trades your bishop with ...Bd6, take back with the h-pawn or retreat to g3. The h-file helps you.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Classical London vs ...e6 and ...Bd6',
      weight: 45,
      moves:
        '1.d4 d5 2.Bf4 {The London bishop comes out before e3 closes its diagonal.} Nf6 3.e3 {Opens the road for the light bishop and protects d4.} e6 4.Nf3 {Develops and guards d4 and e5.} Bd6 5.Bg3 {Keeps the bishop alive. If ...Bxg3, hxg3 gives you the open h-file.} O-O 6.Nbd2 {Heads for e5 and keeps the c-pawn free for c3.} c5 7.c3 {Supports d4 and guards b4 and d4 against ...Qb6 ideas.} Nc6 8.Bd3 {Aims at the kingside; Bd3 and Ne5 make a strong team.} Qe7 9.O-O {King to safety before anything happens in the centre.} Bxg3 10.hxg3 {Take with the h-pawn: g3 covers f4 and the h-file is open for the rook.}',
    },
    {
      kind: 'main',
      name: 'Anti-London ...c5 and ...Qb6',
      weight: 15,
      moves:
        '1.d4 d5 2.Bf4 c5 3.e3 {Solid. Do not take on c5; keep the centre.} Nc6 4.c3 {Now ...Qb6 can be met by Qb3 and b2 is safe.} Qb6 {Black attacks b2 and d4 at once.} 5.Qb3 {Offers the queen trade and guards b2. Never ignore the threat on b2.} c4 6.Qxb6 {Trade queens; Black cannot hold the pawn chain easily.} axb6 7.Nd2 {Prepares b3 to break the c4 pawn and brings the knight to the centre.} e6 8.Ngf3 {Developing. The knight on d2 stays to help b3.} Nf6 9.Be2 {Simple and safe; castle next and play b3 to undermine c4.}',
    },
    {
      kind: 'main',
      name: 'London vs King\u2019s Indian setup (...g6)',
      weight: 15,
      moves:
        '1.d4 Nf6 2.Nf3 {Against 1...Nf6 start with the knight so you can choose the bishop square later.} g6 3.Bf4 {The London bishop now, before e3.} Bg7 4.e3 {Same triangle as always.} O-O 5.Be2 {Short and safe. The bishop will not be hit by ...Nh5 with tempo like on d3.} d6 6.h3 {Gives the bishop f4 a square on h2 if ...Nh5 or ...Nd7 comes.} Nbd7 7.O-O {King safe. Then c3, Nbd2 and a plan with Nh2 or Qe2 and e4.}',
    },
    {
      kind: 'side',
      name: 'Early ...Bf5 (1...d5 2.Bf4 Nf6 3.e3 Bf5)',
      weight: 15,
      moves:
        '1.d4 d5 2.Bf4 Nf6 3.e3 Bf5 {Black copies your bishop.} 4.Nf3 {Keep developing; Qb3 and Nh4 are tempting but not needed.} e6 5.Be2 {Solid. Castle and then c3 and Nbd2 to complete the setup.} Be7 6.O-O O-O 7.Nbd2 {Ready for c3. Black has no real way to attack you.} c5 8.c3 {Supports d4 and guards b4. Do not take on c5 yet.} Nc6 9.Ne5 {Trade or push the knight; central presence with all pieces behind it.}',
    },
    {
      kind: 'side',
      name: 'Early ...Nh5 hits the bishop',
      weight: 6,
      moves:
        '1.d4 d5 2.Bf4 Nf6 3.e3 Nh5 {Black attacks the bishop and wants the bishop pair.} 4.Bg3 {Retreat and offer the trade; ...Nxg3 hxg3 opens the h-file for you.} Nxg3 5.hxg3 {Capture toward the centre. g3 supports f4 and e4 later.} e6 6.Bd3 {Develops and pins Black\u2019s plans on the h7 square.} Bd6 7.Nf3 O-O 8.Nbd2 {Standard development. Plan: e4 or c3 and Qe2.}',
    },
    {
      kind: 'side',
      name: '1...Nf6 2.Nf3 e6 (Queen\u2019s Indian setup)',
      weight: 10,
      moves:
        '1.d4 Nf6 2.Nf3 e6 3.Bf4 {London against the ...e6 setups too. Do not allow ...Bb4+ with tempo.} b6 4.e3 {Open the diagonal and protect d4.} Bb7 5.h3 {Gives the bishop a retreat on h2 and stops ...Ng4.} Be7 6.Nbd2 O-O 7.Bd3 {Natural; the bishop points at h7 and prepares c3 and a later e4.}',
    },
    {
      kind: 'side',
      name: 'Colle-style vs 1...e6 and ...d5',
      weight: 10,
      moves:
        '1.d4 e6 2.Nf3 {Same London structure after ...Nf6; we will meet 3...d5 with Bf4.} Nf6 3.Bf4 d5 4.e3 c5 5.c3 {Solid again: the pawn triangle holds d4.} Nc6 6.Nbd2 Bd6 7.Bg3 O-O 8.Bd3 {The same position as in the classical main line.}',
    },
    {
      kind: 'side',
      name: 'Dutch Defence (1...f5)',
      weight: 8,
      moves:
        '1.d4 f5 2.Bf4 {Against the Dutch the London bishop already hits c7 and e5.} Nf6 3.e3 e6 4.Nf3 Be7 5.Bd3 {Hits f5 and stands next to the future e4 break.} O-O 6.h3 {Gives the bishop f4 a retreat and stops ...Ng4.} d5 7.c3 c5 8.Nbd2 {Complete setup. Black has a stonewall pawn wall; you aim for Ne5 and Qe2.}',
    },
    {
      kind: 'side',
      name: 'Benoni structure (1...c5)',
      weight: 8,
      moves:
        '1.d4 c5 2.d5 {Not a London line, but against ...c5 the space grab is the most solid.} e6 3.e4 exd5 4.exd5 d6 5.Nc3 g6 6.Nf3 Bg7 7.Be2 Nf6 8.O-O O-O 9.Bf4 {Watches e5 and d6. Black has c5 pressure; you play for e5 or a4 and Nd2.}',
    },
    {
      kind: 'side',
      name: '3...Qb6 without ...Nc6',
      weight: 5,
      moves:
        '1.d4 d5 2.Bf4 c5 3.e3 Qb6 {Black attacks b2 straight away.} 4.Qc1 {Guards b2 and keeps the pieces behind it flexible.} Nc6 5.c3 {Now the structure is solid.} Nf6 6.Nf3 {Develop. Do not leave b2 unguarded.}',
    },
    {
      kind: 'trap',
      name: 'Poisoned b2',
      weight: 8,
      moves:
        '1.d4 d5 2.Bf4 c5 3.e3 Qb6 4.Qc1 {Guards b2.} Qxb2 {Greedy. It looks like a free pawn.} 5.Qxb2 {The queen is captured for free: b2 was defended.} cxd4 6.exd4 {A queen up.}',
    },
    {
      kind: 'punish',
      name: 'Queen hits the bishop',
      weight: 5,
      moves:
        '1.d4 d5 2.Bf4 Qd6 {The queen steps onto the diagonal of your bishop.} 3.Bxd6 {The bishop takes the queen. Black has no good recapture for a queen.} exd6 4.e3 {A whole queen up for a bishop.}',
    },
    {
      kind: 'avoid',
      name: 'Do not forget b2 against ...Qb6',
      weight: 10,
      moves:
        '1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6 5.Qb3 {The only good move. Do NOT play Nd2 here: ...Qxb2 wins a pawn and your rook is under fire.} c4 6.Qxb6 axb6 7.Nd2 e6 8.Ngf3 Nf6 9.Be2',
    },
  ],
};

export default o;
