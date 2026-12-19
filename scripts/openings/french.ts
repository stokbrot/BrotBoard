import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'french',
  name: 'French Defence',
  color: 'black',
  group: 'vs 1.e4',
  idea: 'Strike at White’s centre with ...d5 and later ...c5. Solid, but the light bishop needs care.',
  keyIdeas: [
    'Attack the base of White’s pawn chain with ...c5; against e5 also hit it with ...f6.',
    'The bishop on c8 is the problem piece: plan its way out or trade it.',
    'Against 3.Nc3 play the Classical set-up: ...Nf6, ...Be7, ...Nfd7 and break with ...c5.',
    'Castle kingside early and keep the king safe before you start a fight.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Classical: 3.Nc3 Nf6 4.Bg5',
      weight: 30,
      moves: `e4 e6 d4 d5 {Black builds the French pawn centre: ...e6 supports ...d5.} Nc3 Nf6 {Defends d5 and attacks e4. The Classical way: no early pins.}
        Bg5 Be7 {Breaks the pin and prepares to castle.}
        e5 Nfd7 {The knight is attacked, so it steps back. It also eyes e5.}
        Bxe7 Qxe7 {Retake with the queen. It now eyes e5.}
        f4 O-O {King to safety. White has a big centre, but it can be attacked.}
        Nf3 c5 {The key break. Hit d4, the base of the white chain.}
        dxc5 Nxc5 {The knight comes to c5 with an active post.}
        Bd3 Nc6 {Develops and adds pressure on e5. Black is solid and White’s centre is under fire.}`,
    },
    {
      kind: 'main',
      name: 'Advance: 3.e5 c5',
      weight: 30,
      moves: `e4 e6 d4 d5 e5 {The Advance. White gains space but the chain is fixed.} c5 {Strike at the base d4 right away.}
        c3 Nc6 {Adds pressure on d4. Do not let White keep a free centre.}
        Nf3 Qb6 {Hits d4 and b2 at once. White cannot easily guard both.}
        a3 c4 {Closes the queenside and takes space. Black’s plan is ...Na5 and ...Bd7.}
        Nbd2 Na5 {The knight eyes b3 and keeps White from the b2-b4 break.}
        Be2 Bd7 {Develops the bad bishop at last. Next ...Ne7, ...Nec6 and ...f6 to break e5.}
        O-O Ne7 {Heads for c6 and f5. Black is fine.}`,
    },
    {
      kind: 'main',
      name: 'Tarrasch: 3.Nd2 Nf6',
      weight: 15,
      moves: `e4 e6 d4 d5 Nd2 {The Tarrasch. White avoids the pin on c3.} Nf6 {Calm, solid answer. Attack e4 at once.}
        e5 Nfd7 {The usual retreat. The knight eyes e5 and prepares ...c5.}
        Bd3 c5 {Now hit d4. Black has a good version of the French.}
        c3 Nc6 {Pressure on d4 again.}
        Ne2 cxd4 {Opens the c-file and pulls the white pawn away from the centre.}
        cxd4 f6 {Strikes at e5 to undermine White’s grip on the centre.}
        exf6 Nxf6 {The knight is active again. Black has easy development.}
        O-O Bd6 {The bishop sits on a great diagonal toward h2.}
        Nf3 O-O {King safe. Black is fully developed and balanced.}`,
    },
    {
      kind: 'side',
      name: 'Exchange: 3.exd5',
      weight: 15,
      moves: `e4 e6 d4 d5 exd5 {White simplifies. The pawn structure becomes symmetrical.} exd5 {Recapture with the pawn. Black’s light bishop is free now.}
        Nf3 Nf6 {Develop and keep the symmetrical position solid.}
        Bd3 Bd6 {Mirror White. Black can always trade the bishops.}
        O-O O-O {King safe.}
        Bg5 Bg4 {Mirror again: pin the knight on f3 as well.}
        Nbd2 Nbd7 {Support the centre and complete development.}
        c3 c6 {Solid. Black is equal and easy to play.}`,
    },
    {
      kind: 'side',
      name: 'Classical: 4.e5 Nfd7',
      weight: 8,
      moves: `e4 e6 d4 d5 Nc3 Nf6 e5 {White gains space at once. It is more critical than 4.Bg5.} Nfd7 {The usual retreat. Next comes ...c5.}
        f4 {Backs up e5. This is the Steinitz set-up.} c5 {Attack the base d4. Do not wait.}
        Nf3 Nc6 {More pressure on d4.}
        Be3 cxd4 {Release the tension. The pawn on d4 can not be held.}
        Nxd4 Bc5 {Develops with a threat on the d4 knight and the e3 bishop.}
        Qd2 O-O {King safe before the fight starts.}
        O-O-O a6 {A useful waiting move. Black prepares ...Qb6 and ...b5.}`,
    },
    {
      kind: 'side',
      name: 'Classical: 5.Bxf6',
      weight: 4,
      moves: `e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 Bxf6 {White gives up the bishop pair to double Black’s pawns.} Bxf6 {Take back with the bishop. The bishop pair is Black’s compensation.}
        Nf3 O-O {King safe.}
        e5 Be7 {Retreat. It also guards against Bd3 tricks.}
        Bd3 c5 {Again the key break.}
        O-O Nc6 {All the pieces point at d4. Black is fine.}`,
    },
    {
      kind: 'side',
      name: 'King’s Indian Attack: 2.d3',
      weight: 8,
      moves: `e4 e6 d3 {White wants a quiet set-up with Nd2, Ngf3 and g3.} d5 {Take the centre at once.}
        Nd2 Nf6 {Develop with a hit on e4.}
        Ngf3 c5 {Extra central space. The knight guards d5.}
        g3 Nc6 {Develops toward the centre.}
        Bg2 Be7 {Prepare to castle.}
        O-O O-O {King safe. A mirrored game: both sides are ready for their breaks.}
        e5 Nd7 {Do not trade; the knight goes to d7 to hit e5.}
        Re1 b5 {Black grabs queenside space and plans ...b4.}`,
    },
    {
      kind: 'side',
      name: '2.Nf3: the Exchange order',
      weight: 5,
      moves: `e4 e6 Nf3 {A calm move order. Black can still play the same pawn centre.} d5 {Strike at e4 at once.}
        exd5 exd5 {Symmetrical structure.}
        d4 Nf6 {Develop and hit e4/d4 later.}
        Bd3 Bd6 {Mirror White.}
        O-O O-O {King safe.}`,
    },
    {
      kind: 'side',
      name: '2.Qe2',
      weight: 3,
      moves: `e4 e6 Qe2 {A strange early queen move. Avoid ...d5 here: after exd5 the e-file is closed for ...exd5.} c5 {Take space and prepare ...Nc6, ...Nf6 and ...d5 later.}
        Nf3 Nc6 {Develop. Black has easy play.}
        g3 Nf6 {Develops.}
        Bg2 Be7 {Prepare to castle.}
        O-O O-O {King safe.}`,
    },
    {
      kind: 'side',
      name: '2.c4',
      weight: 3,
      moves: `e4 e6 c4 {A rare move. White wants a Queen’s Gambit–style game.} d5 {Strike in the centre.}
        cxd5 exd5 {Open the position.}
        exd5 Qxd5 {Take the pawn. The queen is active.}
        Nc3 Qe6+ {Check with tempo. It blocks the e-file and keeps the queen safe.}
        Be2 Nf6 {Develop with tempo.}
        Nf3 Nc6 {All the pieces come out. Black is fine.}`,
    },
    {
      kind: 'side',
      name: '3.Bd3?!',
      weight: 3,
      moves: `e4 e6 d4 d5 Bd3 {A natural-looking move, but it blocks the d-pawn.} dxe4 {Take the pawn. White’s bishop must recapture.}
        Bxe4 Nf6 {Hit the bishop with tempo.}
        Bd3 c5 {Now hit d4 and open the game. White’s bishop has lost time.}
        Nf3 Nc6 {Develop.}
        O-O cxd4 {Release the tension. White’s bishop has lost time, so Black is comfortable.}`,
    },
    {
      kind: 'trap',
      name: 'Greek gift misfire (Exchange)',
      weight: 5,
      moves: `e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O Bxh7+ {The “Greek gift”. It only works with more attackers. Here it loses a piece.} Nxh7 {Take with the knight.}
        Ng5 {White hopes to attack the knight on h7.} Nxg5 {Take the attacker. Black is a piece up.}
        Bxg5 Qxg5 {The queen takes the bishop too. White has nothing left.}`,
    },
    {
      kind: 'trap',
      name: 'Pawn grab on d4 (Advance)',
      weight: 5,
      moves: `e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Nbd2 {Blocks the d-file, so d4 loses its guard.} cxd4 {Take the pawn.}
        cxd4 Nxd4 {The knight takes, because the white queen cannot reach d4.} Nxd4 Qxd4 {Black wins a pawn and hits b2 and e5 at the same time.}
        Nb3 Qxe5+ {Another pawn with check. Black is clearly better.}`,
    },
    {
      kind: 'punish',
      name: 'Greek gift on the Tarrasch',
      weight: 4,
      moves: `e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 f6 exf6 Nxf6 O-O Bd6 Nf3 O-O Bxh7+ {The classic bishop sacrifice. It fails because the f6 knight takes it.} Nxh7 {Take the bishop with the knight.}
        Ng5 {White hits the knight on h7.} Nxg5 {Take the attacker. Black is a piece up.}
        Bxg5 Qxg5 {The queen takes the bishop too. White has nothing left.}`,
    },
    {
      kind: 'punish',
      name: 'Early queen raid on d5',
      weight: 4,
      moves: `e4 e6 d4 d5 exd5 exd5 Qh5 {The queen comes out early and hits d5.} Nf6 {Hits the queen with tempo.}
        Qxd5 {Greedy: the queen takes a pawn but is lost on the d-file.} Qxd5 {The queen is simply lost. Black is a queen up.}`,
    },
    {
      kind: 'avoid',
      name: 'Milner-Barry bishop trap (Advance)',
      weight: 8,
      moves: `e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 {Block the b5 check first. Do not take ...Nxd4? now: Nxd4 Qxd4 Bb5+ wins the queen.}
        Nc3 {White drifts.} Nxd4 {Safe now: the bishop on d7 stops Bb5+ ideas.}
        Nxd4 Qxd4 {Black has won a pawn.} Bb5 {Hoping for a discovered attack.} Qxe5+ {Check, and Black is clearly better.}`,
    },
  ],
};

export default o;
