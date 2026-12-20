import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'open-game',
  name: 'Open Game (1…e5)',
  color: 'black',
  group: 'vs 1.e4',
  idea: 'Meet 1.e4 with ...e5: take the centre, develop fast and castle. Simple, sound and full of known plans.',
  keyIdeas: [
    'Defend e5 with ...Nc6, then develop knight, bishop and castle before anything fancy.',
    'Against the Spanish play ...a6 and ...Nf6, then ...Be7, ...b5, ...d6 and ...O-O.',
    'Against the Italian play ...Bc5 and ...Nf6, with ...d6 and ...O-O. This avoids the Fried Liver.',
    'Against 3.d4 take the pawn and trade pieces: ...exd4, ...Nf6, ...Bb4 or ...Nxc6.',
    'When the opponent attacks early (queen out, Bc4 on f7), stay calm and develop. Never leave f7 loose.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Ruy Lopez: Closed, Chigorin',
      weight: 30,
      moves: `e4 e5 Nf3 {Attacks e5.} Nc6 {Defends the pawn and develops.} Bb5 {The Spanish: it pressures the knight that guards e5.}
a6 {Asks the bishop what it wants. There is no hurry to take on c6.}
Ba4 Nf6 {Develops and attacks e4.} O-O Be7 {Protects against the Re1 pin and prepares castling.}
Re1 b5 {Drives the bishop back and wins space on the queenside.} Bb3 d6 {Solid. It guards e5 and frees the c8 bishop.}
c3 O-O h3 {White stops ...Bg4.} Na5 {Hits the strong bishop. If it retreats, ...c5 follows.}
Bc2 c5 {Takes space and fights for the centre.} d4 Qc7 {Defends c5 and e5 and watches the c-file.}
Nbd2 cxd4 {Opens the c-file at the right moment.} cxd4 Nc6 {The knight is back in play and hits d4.}
Nb3 a5 {A queenside space grab: the knight on b3 is hit.} Be3 a4 Nbd2 Bd7 {Solid. Everything is developed and White has no clear plan.}`,
    },
    {
      kind: 'main',
      name: 'Italian Game: Giuoco Pianissimo',
      weight: 25,
      moves: `e4 e5 Nf3 Nc6 Bc4 {The Italian: it eyes f7.} Bc5 {The mirror move. It keeps f7 safe from Ng5 tricks and avoids the Fried Liver.}
c3 {White prepares d4.} Nf6 {Develops and hits e4.} d3 {The quiet main line.} d6 {Supports e5 and opens the c8 bishop.}
O-O O-O {Castle early. The king is safe and the rook sees the centre.} Re1 a6 {Gives the bishop on c5 an escape square and stops Bb5.}
Bb3 Ba7 {The bishop stays on the diagonal and eyes f2.} h3 h6 {Takes g5 away from White's pieces.}
Nbd2 Re8 {Supports e5 and the centre. Black has an easy game.}`,
    },
    {
      kind: 'main',
      name: 'Scotch Game',
      weight: 12,
      moves: `e4 e5 Nf3 Nc6 d4 {The Scotch: White opens the centre.} exd4 {Take the pawn. White will get it back.}
Nxd4 Nf6 {Hits e4 and develops with tempo.} Nxc6 {Trading takes the strong knight away.} bxc6 {Recapture towards the centre.}
e5 {Hits the knight on f6.} Qe7 {Hits e5 and prepares to move the knight.} Qe2 Nd5 {The knight lands in the centre.}
c4 Ba6 {Pins down the queen: the bishop hits c4 and f1. White cannot castle easily.}`,
    },
    {
      kind: 'side',
      name: 'Ruy Lopez: Exchange Variation',
      weight: 10,
      moves: `e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 {White gives up the bishop pair for a healthier pawn structure.} dxc6 {Retake with the pawn. You get open lines for your bishops.}
O-O Bg4 {Pins the knight so that d4 is hard to play.} h3 h5 {Do not take back. After hxg4 hxg4 the h-file is yours.}
d3 Qf6 {Keeps the pin and guards the bishop on g4.} Nbd2 Ne7 {Heads to g6 or d5. Your two bishops are strong.}`,
    },
    {
      kind: 'side',
      name: 'Ruy Lopez: 5.d3 (quiet)',
      weight: 8,
      moves: `e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 {A quiet move that avoids the main theory.} b5 {Chase the bishop away at once.}
Bb3 Bc5 {The bishop looks at f2 and takes the diagonal.} c3 d6 {Solid. Castle next.} O-O O-O {Your pieces are all developed and your position is safe.}`,
    },
    {
      kind: 'side',
      name: 'Italian: 4.d4 (Giuoco Piano main attack)',
      weight: 8,
      moves: `e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 {White opens the centre at once.} exd4 {Take it.}
cxd4 Bb4+ {Check. It forces White to decide how to meet it.} Bd2 {The quiet reply.} Bxd2+ {Trading the pinned-down bishop lets your knight go to d5.}
Nbxd2 d5 {The key central break. You equalise easily.} exd5 Nxd5 Qb3 {Hits d5 and b7.} Nce7 {Defends d5 and keeps the position solid.}
O-O O-O {Both sides are safe. Your pieces are well placed.}`,
    },
    {
      kind: 'side',
      name: 'Evans Gambit',
      weight: 4,
      moves: `e4 e5 Nf3 Nc6 Bc4 Bc5 b4 {The Evans: a pawn for quick development.} Bxb4 {Take it. You are a pawn up and you can give it back later.}
c3 Ba5 {Keep the bishop on the long diagonal and pin the knight on c3 down.} d4 exd4 {Open the centre.}
O-O d6 {Do not grab with ...dxc3 and risk an attack. Solid development first.} cxd4 Bb6 {The bishop is safe from the c3-pawn and hits d4.}`,
    },
    {
      kind: 'side',
      name: 'Scotch: 5.Nc3 Bb4',
      weight: 6,
      moves: `e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3 {A natural developing move.} Bb4 {Pins the knight and prepares to double White's pawns.}
Nxc6 bxc6 {Trade, then use the open b-file and the centre.} Bd3 d5 {Strikes in the centre at once.} exd5 cxd5 O-O O-O {Castle. Black has a healthy position.}
Bg5 c6 {Solid. It protects d5 and prepares ...Be7.}`,
    },
    {
      kind: 'side',
      name: 'Scotch: 6.Bd3',
      weight: 5,
      moves: `e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Bd3 {White develops instead of pushing e5.} d5 {Hit the centre now.}
exd5 cxd5 O-O Be7 {Develops and prepares to castle.} Nc3 O-O {Castle. The d5 pawn is safe.}`,
    },
    {
      kind: 'side',
      name: 'Four Knights Game',
      weight: 8,
      moves: `e4 e5 Nf3 Nc6 Nc3 {Develops and defends e4.} Nf6 {Symmetrical development.} Bb5 Bb4 {Mirror it. This pins the knight on c3.}
O-O O-O d3 d6 {Solid. It supports e5 and frees the bishop.} Bg5 Bxc3 {Take the knight before White plays Nd5.}
bxc3 Qe7 {Prepares ...Nd8 and ...Ne6, or ...Ne6 at once.} Re1 Nd8 {The knight reroutes to e6 or g6.} d4 Ne6 {A safe square that eyes d4 and f4. All your pieces are fine.}`,
    },
    {
      kind: 'side',
      name: 'Ponziani (3.c3)',
      weight: 5,
      moves: `e4 e5 Nf3 Nc6 c3 {White wants d4 next.} Nf6 {Attack e4 and let White commit.} d4 Nxe4 {Take it. White gets some play, but it is a free pawn.}
d5 Bc5 {Develops with a threat on f2 and lets the knight on c6 be taken.} dxc6 Bxf2+ {Check. White's king cannot castle any more.} Ke2 Bb6 {The bishop is safe and I get a lasting initiative.}`,
    },
    {
      kind: 'side',
      name: 'Vienna Game',
      weight: 7,
      moves: `e4 e5 Nc3 {The Vienna: White supports e4 and prepares f4.} Nf6 {Develop and hit e4.} Bc4 Nxe4 {The sound way to take the pawn.}
Qh5 {An old trick. It hits e5 and f7.} Nd6 {The only good square. It hits the bishop on c4.} Bb3 Be7 {Solid. It guards the rest and prepares castling.}
Nf3 Nc6 {Defends e5 and develops.} Nxe5 O-O {Castle. White's attack on f7 is over, and you have a good game.}`,
    },
    {
      kind: 'side',
      name: 'Vienna Gambit (3.f4)',
      weight: 5,
      moves: `e4 e5 Nc3 Nf6 f4 {The Vienna Gambit.} d5 {Hit the centre at once. This is the sound answer.} fxe5 Nxe4 {Take the pawn back.}
Nf3 Be7 {Calm development.} d4 O-O {Castle.} Bd3 f5 {Supports your knight on e4 and frees the pawn.}`,
    },
    {
      kind: 'side',
      name: 'King’s Gambit',
      weight: 6,
      moves: `e4 e5 f4 {The King's Gambit.} exf4 {Take the pawn. Keep it as long as you can.} Nf3 d6 {Defends e5 and opens the bishop. A solid way to hold the pawn.}
Bc4 h6 {Stops Ng5 and f7 tricks.} d4 g5 {Defend f4 with the pawn chain.} O-O Bg7 {The bishop supports the pawn chain.}
c3 Nc6 {Pressure on d4. White needs a lot of time to get the pawn back.}`,
    },
    {
      kind: 'side',
      name: 'Bishop’s Opening',
      weight: 6,
      moves: `e4 e5 Bc4 {The Bishop's Opening: it hits f7.} Nf6 {Develop and hit e4.} d3 {Defends e4 quietly.} c6 {Prepares ...d5 and opens space for the queen.}
Nf3 d5 {Strike in the centre.} Bb3 Bd6 {Develops and keeps e5 safe.} O-O O-O {Castle. Black has a fine, equal game.}
Nc3 d4 {Kicks the knight and gains space; it will not find a good square.} Ne2 c5 {Supports d4 and opens the c6 square for the knight.} Ng3 Nc6 {All pieces are out and the centre is mine.}`,
    },
    {
      kind: 'side',
      name: 'Bishop’s Opening: 3.Nf3',
      weight: 4,
      moves: `e4 e5 Bc4 Nf6 Nf3 {Same idea, now with a knight.} Nxe4 {Take it. This is a known gambit and Black is fine.} Nc3 Nxc3 {Trade the knight, then ...f6 and castle.}
dxc3 f6 {Defends e5 and opens the kingside. Black has a solid game.} O-O Qe7 {Safe. It holds e5 and prepares ...Nc6.}`,
    },
    {
      kind: 'side',
      name: 'Center Game (2.d4)',
      weight: 5,
      moves: `e4 e5 d4 {The Center Game: White opens at once.} exd4 {Take it.} Qxd4 {The queen comes out early.} Nc6 {Gains a tempo on the queen.}
Qe3 Nf6 {Develop with threats.} Nc3 Bb4 {Pin the knight.} Bd2 O-O {Castle. Black has a fast lead in development.}
O-O-O Re8 {The rook looks at the queen on e3.}`,
    },
    {
      kind: 'punish',
      name: 'Scholar’s mate attempt (3.Qh5??)',
      weight: 4,
      moves: `e4 e5 Bc4 Nf6 Qh5 {Looks like the Scholar's mate, but the knight is on f6.} Nxh5 {The queen hangs. This loses at once.}
Bxf7+ Kxf7 {Take the bishop. Black is a queen up.}`,
    },
    {
      kind: 'punish',
      name: 'Early queen: 2.Qh5',
      weight: 5,
      moves: `e4 e5 Qh5 {The queen comes out too early.} Nc6 {Develops and defends e5. The queen has no real threat yet.} Bc4 g6 {Hits the queen and blocks the h5-e8 line.}
Qf3 Nf6 {Develops with tempo and hits e4; the queen must watch f7.} Qxf6 {Greedy: the queen takes a knight but is simply recaptured.} Qxf6 {A queen trade that costs White a knight.}`,
    },
    {
      kind: 'trap',
      name: 'Scotch: Ba6 trap',
      weight: 8,
      moves: `e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 cxd5 {Wins a knight, but it opens the line to White's queen.} Bxe2 {The bishop takes the queen; White cannot keep both pieces.}`,
    },
  ],
};

export default o;
