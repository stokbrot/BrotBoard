import type { OpeningSource } from './format';

const o: OpeningSource = {
  id: 'scandinavian',
  name: 'Scandinavian Defence',
  color: 'black',
  group: 'vs 1.e4',
  idea: 'Take the centre pawn at once, recapture with the queen and keep it safe on a5.',
  keyIdeas: [
    'Recapture with ...Qxd5, then step back to a5 when Nc3 hits the queen.',
    'Build a solid set-up: ...Nf6, ...c6, ...Bf5 (or ...Bg4) and ...e6.',
    'Develop the light bishop outside the pawn chain before playing ...e6.',
    'Watch the a5-queen: a bishop on d2 and a knight move can hit it with tempo.',
  ],
  lines: [
    {
      kind: 'main',
      name: 'Main line: 3.Nc3 Qa5 4.d4',
      weight: 60,
      moves: `e4 d5 exd5 {White takes the pawn.} Qxd5 {Retake with the queen. It is safe for now.}
        Nc3 {Gains a tempo on the queen.} Qa5 {The queen steps back to a5. It pins the knight a little and eyes e5.}
        d4 {White takes the centre.} Nf6 {Develops and hits e4 and d5.}
        Nf3 c6 {Solid. It makes room for the queen on c7 and supports ...Bf5.}
        Bc4 Bf5 {The bishop develops outside the pawn chain, before ...e6.}
        Bd2 {Prepares a discovered attack on the queen.} e6 {Closes the diagonal for the white bishop and gets ready to castle.}
        Nd5 {White hits the queen with a discovered attack.} Qd8 {Retreat. Never take on d5 with the pawn.}
        Nxf6+ Qxf6 {Queen recaptures. Black has a solid position and the bishop pair is gone, but the structure is healthy.}`,
    },
    {
      kind: 'main',
      name: '4.Bc4 Nf6 (early bishop)',
      weight: 12,
      moves: `e4 d5 exd5 Qxd5 Nc3 Qa5 Bc4 {Pressures f7 and develops.} Nf6 {Develops. ...Nf6 hits e4.}
        Nf3 c6 d4 {Back to the main position by transposition.} Bf5 {The usual development.}
        Bd2 e6`,
    },
    {
      kind: 'side',
      name: '3.Nf3 Nf6 4.d4 Bg4',
      weight: 15,
      moves: `e4 d5 exd5 Qxd5 Nf3 {Develops without hitting the queen.} Nf6 {Develops and eyes the centre.}
        d4 Bg4 {Pins the knight on f3 and develops the bishop.}
        Be2 e6 {Opens the f8 bishop.} O-O Nc6 {Pressure on d4.}`,
    },
    {
      kind: 'side',
      name: '3.Be2 (quiet)',
      weight: 5,
      moves: `e4 d5 exd5 Qxd5 Be2 {A quiet move to avoid ...Qxg2 ideas.} Nf6 d4 Bg4 {Same idea as against 3.Nf3.}
        Nf3 e6 O-O Nc6`,
    },
    {
      kind: 'side',
      name: '2.e5 (advance)',
      weight: 4,
      moves: `e4 d5 e5 {White avoids the exchange and gains space.} Bf5 {Develops the bishop before closing the pawn chain with ...e6.}
        Nf3 e6 {Now the bishop has come out first.} d4 c5 {Hit the centre at once.}
        c3 Nc6 Be2 Nge7`,
    },
    {
      kind: 'side',
      name: '2.Nc3 d4 (Nc3 sideline)',
      weight: 3,
      moves: `e4 d5 Nc3 d4 {Kick the knight.} Nce2 e5 {Take space and secure the pawn.} Ng3 Nf6 Nf3 Nc6`,
    },
    {
      kind: 'side',
      name: '2.d3?! (passive)',
      weight: 2,
      moves: `e4 d5 d3 dxe4 {Take the pawn.} dxe4 Qxd1+ {Trade queens.} Kxd1 Nf6 Nc3 e5 {Take space.}`,
    },
    {
      kind: 'avoid',
      name: 'Nb5 shot on the queen',
      weight: 8,
      moves: `e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Nb5 {The knight jumps with a discovered attack on the queen. After ...cxb5? Bxb5+ Nbd7 Bxa5 wins the queen.}
        Qd8 {Safe retreat. Do not take the knight with ...cxb5.} Nc7+ {A threat of a fork} Qxc7 {The queen wins the knight. Black is better.}`,
    },
  ],
};

export default o;
