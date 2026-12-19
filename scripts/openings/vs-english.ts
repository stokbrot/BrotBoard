import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'vs-english',
  name: 'Against 1.c4',
  color: 'black',
  group: 'vs others',
  idea: 'Meet 1.c4 with ...e5 and take the centre like a Sicilian with the colours reversed.',
  keyIdeas: [
    '...e5 grabs the centre at once; you are a tempo ahead of a normal Sicilian for White.',
    'Develop with ...Nf6 and ...Nc6, then hit c4 with ...d5 when White plays g3.',
    'After ...d5 cxd5 Nxd5 the knight goes to b6 to keep the centre safe; castle early.',
    'Against quiet setups (e3, d3, b3) simply build the same centre and develop.',
    'Watch your e5 pawn: keep it defended and answer Nd5 or Nxe5 ideas calmly.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Four Knights, 4.g3',
      weight: 45,
      moves:
        'c4 e5 {Take the centre at once. This is the Sicilian with the colours reversed.} Nc3 Nf6 {Develop and watch e4 and d5.} Nf3 Nc6 {Defends e5 and finishes the knight development.} g3 d5 {Strikes at c4 before White gets the fianchetto going.} cxd5 Nxd5 Bg2 Nb6 {The knight retreats to b6 so Nxc3 and Nxe5 ideas stop. It also hits nothing but is safe.} O-O Be7 {Quiet development; the e5 pawn stays protected.} d3 O-O a3 {White prepares b4.} Be6 {The bishop eyes c4 and b3 and stops Nd5 tricks.} b4 f6 {Solid: e5 is held, and the king stays safe.} Bb2 Qd7',
    },
    {
      kind: 'main',
      name: '3.g3 d5',
      weight: 20,
      moves:
        'c4 e5 Nc3 Nf6 g3 {White tries to avoid Nf3 lines.} d5 {Same plan: hit c4 at once.} cxd5 Nxd5 Bg2 Nb6 Nf3 {Now e5 is attacked.} Nc6 {Defends e5 and transposes to the main line.} O-O Be7 d3 O-O',
    },
    {
      kind: 'side',
      name: '2.g3 Nf6 3.Bg2 d5',
      weight: 12,
      moves:
        'c4 e5 g3 Nf6 {Develop first; ...d5 comes next.} Bg2 d5 cxd5 Nxd5 Nc3 Nb6 {Keeps the knight safe from Nxd5 and eyes c4 and d5.} Nf3 Nc6 O-O Be7 d3 O-O',
    },
    {
      kind: 'side',
      name: 'Botvinnik: 4.e4',
      weight: 8,
      moves:
        'c4 e5 Nc3 Nf6 Nf3 Nc6 e4 {White takes the big centre, a Botvinnik setup.} Bb4 {Pins the knight so White cannot easily hold the centre.} Bd3 d6 {Solid; supports e5.} O-O Bxc3 {Gives up the bishop pair to wreck the pawns.} bxc3 O-O',
    },
    {
      kind: 'side',
      name: '2.Nf3 e4',
      weight: 8,
      moves:
        'c4 e5 Nf3 e4 {The knight has no good square. The pawn gains time.} Nd4 Nf6 {Develops and attacks nothing yet, but ...Bb4 and ...Nc6 will hit the knight.} Nc3 Bb4 {Pins the c3 knight, which guards the d4 knight.} g3 Nc6 {Attacks the knight on d4.} Nc2 Bxc3 {Takes the defender of the centre.} bxc3 d5 {Opens the centre; Black is fully equal.}',
    },
    {
      kind: 'side',
      name: '2.e3',
      weight: 7,
      moves:
        'c4 e5 e3 Nf6 {Develop; White is slow.} Nc3 d5 {Open the centre while White is undeveloped.} cxd5 Nxd5 Bc4 Nb6 Bb3 Nc6 {Defends e5.} Nf3 Be7 O-O O-O',
    },
    {
      kind: 'side',
      name: '2.d3',
      weight: 6,
      moves:
        'c4 e5 d3 Nf6 g3 d5 {Take space; White has no real pressure.} cxd5 Nxd5 Bg2 Nb6 Nc3 Nc6 Nf3 Be7 O-O O-O',
    },
    {
      kind: 'side',
      name: '2.b3',
      weight: 5,
      moves:
        'c4 e5 b3 Nc6 {Defends e5 against the long diagonal bishop.} Bb2 d6 e3 Nf6 Nf3 Be7 Be2 O-O',
    },
    {
      kind: 'punish',
      name: 'Nxe5 after the d5 exchange',
      weight: 6,
      moves:
        'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Nxe5 {White grabs a pawn, but the pieces are loose.} Nxe5 {Takes the knight first.} Nxd5 {White takes back.} Qxd5 {The queen attacks the rook on h1 and the knight on e5 along open lines.} d4 {White hits the knight but forgets the rook.} Qxh1 {Wins the rook; the queen is safe for now.}',
    },
    {
      kind: 'punish',
      name: 'Nxe5 loses a piece',
      weight: 6,
      moves:
        'c4 e5 Nc3 Nf6 Nf3 Nc6 Nxe5 {White grabs a pawn. It looks safe but White gets only one pawn for a piece.} Nxe5 {Take the knight; nothing can retake it.} d4 {White hopes to fork the knight and bishop.} Ng6 {Retreat; Black is a knight up for a pawn.} e4 Bb4',
    },
    {
      kind: 'punish',
      name: 'Ng5 attacks f7',
      weight: 5,
      moves:
        'c4 e5 Nf3 e4 Ng5 {White attacks e4 and f7, but the knight is loose.} Qxg5 {The e7 pawn moved, so the queen sees g5. A free knight.} e3 d5',
    },
  ],
};

export default o;
