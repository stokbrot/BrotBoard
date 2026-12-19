import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-french',
  name: 'Against the French (Advance)',
  color: 'white',
  group: '1.e4',
  idea: 'Against the French you gain space with e5, then attack the black centre with c3 and quick development.',
  keyIdeas: [
    'After e5 the pawn chain d4-e5 is yours. Black hits the base with ...c5, so support d4 with c3 and Nf3.',
    'Black\'s light-squared bishop is locked in by its own pawns. Keep it that way and aim for a space advantage.',
    'Do not rush. Develop with Nf3, Be2 and O-O, and only react to ...cxd4 when it helps you.',
    'Watch b2 when ...Qb6 appears: keep the bishop on c1 or support b2 with a3 and b4 ideas.',
    'A later f4 or Nc2-e3 can add pressure, but your main plan is simple: a solid centre and a safe king.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Advance: ...Qb6 and ...c4',
      weight: 45,
      moves: `1.e4 {Take the centre.} e6 2.d4 {A second pawn in the centre.} d5
3.e5 {The Advance: a space gain and a locked pawn chain.} c5
4.c3 {Protects d4 so ...cxd4 can be met by cxd4.} Nc6
5.Nf3 {Develops and defends d4 once more.} Qb6
6.a3 {Prepares b4 and stops ...Bb4. A flexible way to meet the queen.} c4
7.Nbd2 {Develops and prepares to meet ...Na5 with b4 only when it is safe.} Na5
8.Be2 {Develops and gets ready to castle.} Bd7
9.O-O {Castle while Black is still passive.} Ne7
10.Rb1 {Supports a later b4 which opens the b-file against the queen.}`,
    },
    {
      kind: 'main',
      name: 'Advance: ...Bd7 and ...Nge7',
      weight: 35,
      moves: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Bd7
6.Be2 {A calm developing move. Be2 protects the knight on f3 against ...Nb4 ideas.} Nge7
7.Na3 {Heads for c2, where the knight protects d4 and b4 stays under control.} cxd4
8.cxd4 {Recapture with the pawn to keep a strong centre.} Nf5
9.Nc2 {Guards d4 and e3 and clears the way for Be3.} Be7
10.Ne3 {Challenges the strong knight on f5.} Nxe3
11.Bxe3 {Your bishop covers d4 and the position is a little more comfortable for you.}`,
    },
    {
      kind: 'side',
      name: '4...Nc6 5.Nf3 cxd4',
      weight: 15,
      moves: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 cxd4
6.cxd4 {Pawn recapture. Your centre is fine and the c-file is half open.} Bd7
7.Be2 {Solid development.} Nge7
8.Nc3 {Pressure on d5 and the d4 pawn is protected by Nf3.}`,
    },
    {
      kind: 'side',
      name: '5...Nge7 6.Na3',
      weight: 6,
      moves: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Nge7
6.Na3 {The knight goes to c2 and so protects d4 after ...cxd4 cxd4.} cxd4
7.cxd4 Nf5
8.Nc2 {Protects d4 and keeps the e3 square free for the knight or bishop.}`,
    },
    {
      kind: 'side',
      name: 'Early ...f6',
      weight: 6,
      moves: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 f6
6.exf6 {Open the e-file and trade off the cramped pawn structure.} Nxf6
7.Bd3 {Develops with tempo and eyes h7.} Bd6
8.O-O {Castle. You are ahead in development.}`,
    },
    {
      kind: 'side',
      name: '2...c5 (Franco-Sicilian)',
      weight: 8,
      moves: `1.e4 e6 2.d4 c5 {Black leaves the French and heads for a Sicilian.}
3.Nf3 {Develop and invite ...cxd4.} cxd4
4.Nxd4 {Open Sicilian structure with a knight on d4.} Nc6
5.Nc3 {Develops and controls e4 and d5.} Qc7
6.Be3 {Keeps the dark bishop active and guards d4.} a6
7.Be2 Nf6
8.O-O {Castle. A normal Taimanov structure.}`,
    },
    {
      kind: 'side',
      name: '2...b6',
      weight: 6,
      moves: `1.e4 e6 2.d4 b6 {Black plans ...Bb7 against e4.}
3.Nf3 {Develop and protect e5 ideas.} Bb7
4.Bd3 {Defends e4 and develops.} Nf6
5.Qe2 {Protects e4 so that Black cannot trade it.} Be7
6.O-O O-O
7.c4 {Takes space in the centre.} d6
8.Nc3 {Develop the last minor piece.}`,
    },
    {
      kind: 'punish',
      name: 'Greedy ...Nxd4',
      weight: 8,
      moves: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 cxd4 6.cxd4
Nxd4 {This loses a piece: the knight is protected by nobody.}
7.Nxd4 {Free knight. If ...Qxd4, Qxd4 wins the queen for a knight.} Qb6
8.Nb3 {Keeps the extra piece and avoids a fork on b2.}`,
    },
    {
      kind: 'punish',
      name: '...Nfxd4 with too few defenders',
      weight: 6,
      moves: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Bd7 6.Be2 Nge7 7.Na3 cxd4 8.cxd4 Nf5 9.Nc2
Nfxd4 {A cheap trick that fails. Black has too few pieces on d4.}
10.Ncxd4 {Take with the knight.} Nxd4
11.Nxd4 {Black has no more pieces on d4. ...Qxd4 would lose to Qxd4.}`,
    },
  ],
};

export default o;
