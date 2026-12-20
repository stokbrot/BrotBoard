import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'italian',
  name: 'Italian Game',
  color: 'white',
  group: '1.e4',
  idea: 'Develop fast, aim the bishop at f7, and build a strong centre with c3 and d3 before you act.',
  keyIdeas: [
    'The bishop on c4 eyes f7, so Black has to be careful with that pawn.',
    'Play c3 and d3, castle, then put a rook on e1. This slow set-up is hard to go wrong with.',
    'Retreat the bishop to b3 when Black plays a6, so it stays on the diagonal.',
    'Later you can push d4 or play Nbd2-f1-g3 and attack on the kingside.',
    'Watch for tricks on f7 and e5, for you and for your opponent.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Giuoco Pianissimo',
      weight: 40,
      moves:
        'e4 {Takes space in the centre and opens lines for the queen and bishop.} e5 Nf3 {Attacks e5 and develops.} Nc6 Bc4 {The Italian bishop. It aims at f7, the weakest point.} Bc5 c3 {Prepares d4 to build a big centre, and gives the bishop the retreat square c2.} Nf6 d3 {A calm move. It holds e4 and lets the bishop on c1 out.} d6 O-O {Gets the king safe before anything else.} O-O Re1 {Protects e4 and keeps the e-file ready.} a6 Bb3 {Keeps the bishop on the diagonal, so a later ...b5 does not hit it.} Ba7 h3 {Stops ...Bg4 and ...Ng4 for good.} h6 Nbd2 {Heads for f1 and g3.} Re8 Nf1 {The knight takes the long way round to g3 or e3.} Be6 Bxe6 {Trading removes Black\'s active bishop.} Rxe6 Ng3 {The knight is ready for h4 or f5, and you can push d4 later.}',
    },
    {
      kind: 'main',
      name: 'Two Knights, 4.d3',
      weight: 30,
      moves:
        'e4 e5 Nf3 Nc6 Bc4 Nf6 {Counter-attacks e4 at once.} d3 {The quiet answer. It protects e4 and avoids sharp lines after 4.Ng5.} Be7 O-O {Castle before Black can plan ...Bc5 and ...d5.} O-O Re1 {Protects e4 so the d-pawn is free to move.} d6 c3 {Makes room for the bishop on c2 or b3, and prepares d4.} a6 Bb3 {Saves the bishop from ...b5 and keeps the f7 target.} Na5 Bc2 {Keeps the bishop. Now ...Nc4 is not a threat.} c5 Nbd2 Nc6 Nf1 {The same route as before. The knight goes to g3.} Re8 Ng3 {Now the knight covers f5 and h5. You can think about d4.}',
    },
    {
      kind: 'side',
      name: 'Pianissimo with ...Qe7',
      weight: 8,
      moves:
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Qe7 {Black protects the bishop and hits nothing yet. A bit passive.} d3 {Same plan. d3 is a solid answer.} Nf6 O-O d6 Re1 a6 Bb3 Ba7 Nbd2 {Heads for f1.} O-O Nf1 Be6 Bxe6 Qxe6 Ng3 {Same set-up. Next you can think about d4 or Nf5.}',
    },
    {
      kind: 'side',
      name: 'Hungarian Defence (3...Be7)',
      weight: 6,
      moves:
        'e4 e5 Nf3 Nc6 Bc4 Be7 {A quiet move. Black avoids early tricks but gives you a free hand.} d3 {Play the same slow set-up.} d6 c3 Nf6 O-O O-O Re1 Na5 {Black wants to trade your bishop.} Bb3 {Offer the trade. After Nxb3 you get the a-file.} Nxb3 axb3 {Recapturing with the a-pawn opens the a-file for your rook.} c6 Nbd2 {Heads for f1 and g3, and d4 is on the way.}',
    },
    {
      kind: 'side',
      name: 'Philidor with Bc4',
      weight: 10,
      moves:
        'e4 e5 Nf3 d6 {The Philidor. It is solid but passive.} Bc4 {The bishop eyes f7 at once. Black cannot play ...f5 without risk.} Nf6 d3 {Quiet and safe. d4 is also possible, but the slow plan is easier to remember.} Be7 O-O O-O Re1 Nc6 c3 {You have the same set-up as in the Pianissimo.} a6 Bb3 Na5 Bc2 {The usual retreat. The bishop stays on the long diagonal.} c5 Nbd2 {Next comes Nf1-g3.}',
    },
    {
      kind: 'side',
      name: 'Petrov Defence',
      weight: 12,
      moves:
        'e4 e5 Nf3 Nf6 {The Petrov. Black counter-attacks e4.} Nxe5 {Take the pawn. Black cannot win it back with ...Nxe4 yet.} d6 Nf3 {Retreat before Black wins the knight. Never play 4.Nxf7?.} Nxe4 d4 {Takes the centre and opens the bishop.} d5 Bd3 {The bishop attacks the knight on e4 and eyes h7.} Be7 O-O Nc6 c4 {Attacks the centre. If Black takes on c4, you win time.} Nb4 Be2 {Keeps the bishop and stays flexible.} O-O Nc3 {The knight attacks e4 and prepares to trade it off.}',
    },
    {
      kind: 'side',
      name: 'Blackburne Shilling (3...Nd4)',
      weight: 3,
      moves:
        'e4 e5 Nf3 Nc6 Bc4 Nd4 {A trick. If you take the pawn with 4.Nxe5? Black plays ...Qg5 and has strong threats on g2 and f2.} Nxd4 {Do not grab the pawn on e5. Trade knights and keep your extra development.} exd4 O-O {Castle. The d4 pawn is weak, and you have easy play.} c6 {The best defence: it makes room for ...d5 and ...Qb6.} Re1 {Puts the rook on the open e-file where it hits the king side.} d6 c3 {Attacks the d4 pawn and opens the bishop on c1.} Be7 cxd4 {You are a pawn up with a big centre.}',
    },
    {
      kind: 'trap',
      name: 'Blackburne: 5...Bc5 loses a pawn and the king',
      weight: 3,
      moves:
        'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 {Natural, but it leaves f7 weak and the bishop undefended.} Bxf7+ {The bishop takes with check and drags the king out.} Kxf7 Qh5+ {Check, and the bishop on c5 is hanging.} g6 Qd5+ {A second check lines up the queen against c5.} Kg7 Qxc5 {You win the bishop and the king is exposed.}',
    },
    {
      kind: 'trap',
      name: 'Pianissimo: 5...d5 6.exd5 Nxd5 7.Qb3',
      weight: 4,
      moves:
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d5 exd5 Nxd5 Qb3 {The queen hits d5 and f7 together.} Nd4 {Black tries to block, but this just loses a piece.} cxd4 {The knight is lost, and Black\'s ...Bb4+ does not help.}',
    },
    {
      kind: 'trap',
      name: 'Légal\'s Mate',
      weight: 8,
      moves:
        'e4 e5 Nf3 d6 Bc4 Bg4 {Black pins the knight on f3 to the queen.} Nc3 {Develop. Do not play Bxf7+ right away.} g6 {Black does not see the trap.} Nxe5 {The pin is not real. If Black takes the queen, a mate comes.} Bxd1 {Black grabs the queen. This loses.} Bxf7+ {Check! The king must move.} Ke7 Nd5# {Mate. Three minor pieces cover all the squares.}',
    },
    {
      kind: 'trap',
      name: 'Petrov Copycat (...Nxe4 too early)',
      weight: 8,
      moves:
        'e4 e5 Nf3 Nf6 Nxe5 Nxe4 {Black copies the move. This is a mistake: the knight on e5 is not protected.} Qe2 {Pins the knight against the king. Qe2 also attacks it.} Nf6 {Black runs away. This loses the queen.} Nc6+ {Discovered check! The queen on e2 gives check, and the knight attacks the queen on d8.} Qe7 Nxe7 {You win the queen for a knight.} Bxe7',
    },
    {
      kind: 'punish',
      name: 'Damiano Defence (2...f6)',
      weight: 4,
      moves:
        'e4 e5 Nf3 f6 {The Damiano. This move weakens the king and the e8-h5 diagonal.} Nxe5 {A strong sacrifice. Take the pawn, then bring the queen to h5.} fxe5 {Black takes the knight and opens the diagonal.} Qh5+ {Check! The king has to move or block.} g6 {The most natural block, but it loses the rook.} Qxe5+ {A fork: the king and the rook on h8.} Qe7 Qxh8 {You win a rook and still have a strong attack.}',
    },
    {
      kind: 'punish',
      name: 'Damiano: Black walks the king',
      weight: 2,
      moves:
        'e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7 {The king avoids the rook fork but is exposed.} Qxe5+ Kf7 {Black tries to hide.} Bc4+ {Check. Bring more pieces in with tempo.} d5 Bxd5+ Kg6 h4 {Threat: h5+. The black king has no safe squares left.}',
    },
    {
      kind: 'punish',
      name: 'Légal: Black takes the knight',
      weight: 3,
      moves:
        'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 dxe5 {Black takes the knight. This is also a mistake.} Qxg4 {You win the bishop for a pawn, and Black is a piece down.}',
    },
    {
      kind: 'punish',
      name: 'Two Knights: ...Nxe4 grab',
      weight: 3,
      moves:
        'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Nxe4 {Black grabs the pawn. It looks free, but d3 attacks the knight on e4.} dxe4 {You win a knight for a pawn. Black has no real attack.} Bc5 {Black hopes for ...Bxf2+.} O-O {Castle. The king is safe, and you are a piece up.}',
    },
  ],
};

export default o;
