// Writes the "brot" piece set (own artwork, soft rounded style) to public/pieces/brot/*.svg.
//   node scripts/make-pieces.mjs
// Every piece is drawn on a 100×100 grid from a few simple shapes; both colours share the shapes.
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = 'public/pieces/brot';

const COLOURS = {
  w: { light: '#ffffff', dark: '#dcd9d3', line: '#4f4c48', detail: '#4f4c48', eye: '#4f4c48' },
  b: { light: '#75716c', dark: '#46433f', line: '#262422', detail: '#262422', eye: '#c9c5bf' },
};

// Shapes: [kind, attributes]. "fill" shapes get the gradient and outline; "line" shapes only a stroke;
// "dot" shapes are filled with the eye colour.
const base = (y = 80, x0 = 22, x1 = 78) => ['fill', { d: rrect(x0, y, x1, 89, 4) }];
const PIECES = {
  P: [
    ['fill', { d: 'M23 88 Q23 74 37 72 L63 72 Q77 74 77 88 Z' }],
    ['fill', { d: 'M40 63 Q43 52 44 46 L56 46 Q57 52 60 63 Z' }],
    ['fill', { d: ellipse(50, 63, 17, 5.5) }],
    ['fill', { d: circle(50, 34, 14) }],
  ],
  R: [
    ['fill', { d: 'M29 34 L29 19 Q29 16 32 16 L37 16 Q40 16 40 19 L40 23 L45 23 L45 19 Q45 16 48 16 L52 16 Q55 16 55 19 L55 23 L60 23 L60 19 Q60 16 63 16 L68 16 Q71 16 71 19 L71 34 Z' }],
    ['fill', { d: 'M34 73 L37 39 L63 39 L66 73 Z' }],
    ['fill', { d: rrect(29, 32, 71, 41, 3) }],
    ['fill', { d: rrect(27, 72, 73, 81, 3) }],
    base(),
  ],
  B: [
    ['fill', { d: 'M30 82 Q32 72 40 71 L60 71 Q68 72 70 82 Z' }],
    base(81, 24, 76),
    ['fill', { d: 'M50 21 C65 31 69 45 63 58 Q59 65 50 65 Q41 65 37 58 C31 45 35 31 50 21 Z' }],
    ['fill', { d: ellipse(50, 67, 16, 5) }],
    ['fill', { d: circle(50, 16, 5.5) }],
    ['line', { d: 'M57 33 L47 45' }],
  ],
  N: [
    ['fill', { d: 'M33 80 C34 68 40 62 45 56 C38 59 31 60 26 57 C20 54 19 47 24 43 L39 26 C41 22 43 18 46 14 L50 7 L55 15 C67 18 77 30 77 50 C77 64 73 72 71 80 Z' }],
    ['line', { d: 'M58 21 C67 29 70 43 68 60' }],
    ['dot', { d: circle(40, 32, 2.8) }],
    ['dot', { d: circle(27, 49, 1.6) }],
    ['fill', { d: rrect(28, 74, 72, 82, 3) }],
    base(81),
  ],
  Q: [
    ['fill', { d: 'M30 77 L24 37 L34 52 L37 27 L44 48 L50 23 L56 48 L63 27 L66 52 L76 37 L70 77 Z' }],
    ['fill', { d: circle(24, 34, 4.2) }],
    ['fill', { d: circle(37, 24, 4.2) }],
    ['fill', { d: circle(50, 19, 4.2) }],
    ['fill', { d: circle(63, 24, 4.2) }],
    ['fill', { d: circle(76, 34, 4.2) }],
    ['fill', { d: rrect(28, 68, 72, 78, 3) }],
    base(),
  ],
  K: [
    ['fill', { d: rrect(46.5, 11, 53.5, 38, 2) }],
    ['fill', { d: rrect(40, 18, 60, 25, 2) }],
    ['fill', { d: 'M30 77 Q23 54 28 45 Q34 37 43 41 L50 45 L57 41 Q66 37 72 45 Q77 54 70 77 Z' }],
    ['line', { d: 'M50 45 L50 66' }],
    ['fill', { d: rrect(28, 68, 72, 78, 3) }],
    base(),
  ],
};

function rrect(x0, y0, x1, y1, r) {
  return `M${x0 + r} ${y0} H${x1 - r} Q${x1} ${y0} ${x1} ${y0 + r} V${y1 - r} Q${x1} ${y1} ${x1 - r} ${y1} H${x0 + r} Q${x0} ${y1} ${x0} ${y1 - r} V${y0 + r} Q${x0} ${y0} ${x0 + r} ${y0} Z`;
}
function ellipse(cx, cy, rx, ry) {
  return `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
}
function circle(cx, cy, r) {
  return ellipse(cx, cy, r, r);
}

function svg(colour, shapes) {
  const c = COLOURS[colour];
  const parts = shapes.map(([kind, { d }]) => {
    if (kind === 'line') return `<path d="${d}" fill="none" stroke="${c.detail}" stroke-width="3" stroke-linecap="round"/>`;
    if (kind === 'dot') return `<path d="${d}" fill="${c.eye}"/>`;
    return `<path d="${d}" fill="url(#g)" stroke="${c.line}" stroke-width="3.2" stroke-linejoin="round"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 4 90 90">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0.35"><stop offset="0.35" stop-color="${c.light}"/><stop offset="1" stop-color="${c.dark}"/></linearGradient></defs>
<ellipse cx="50" cy="90" rx="29" ry="3.2" fill="#000" opacity="0.14"/>
${parts.join('\n')}
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
for (const colour of ['w', 'b']) {
  for (const [type, shapes] of Object.entries(PIECES)) writeFileSync(`${OUT}/${colour}${type}.svg`, svg(colour, shapes));
}
console.log(`${OUT}: 12 pieces`);
