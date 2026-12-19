// Writes the built-in boards (own colour pairs) to public/boards/<id>.svg.
//   node scripts/make-boards.mjs
// A board file is any 8×8 SVG (a8 top left). The app reads the colours for the coordinates from
// data-light / data-dark on the <svg> element and the display name from data-name.
import { mkdirSync, writeFileSync } from 'node:fs';

const BOARDS = {
  green: ['Green', '#ebecd0', '#739552'],
  brown: ['Brown', '#f0d9b5', '#b58863'],
  blue: ['Blue', '#dee3e6', '#8ca2ad'],
  slate: ['Slate', '#d9dde3', '#6f7b8b'],
  sand: ['Sand', '#f3e7cf', '#c9a56f'],
};

let dark = '';
for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) if ((row + col) % 2 === 1) dark += `M${col} ${row}h1v1h-1z`;

mkdirSync('public/boards', { recursive: true });
for (const [id, [name, light, darkColour]] of Object.entries(BOARDS)) {
  writeFileSync(
    `public/boards/${id}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges" data-name="${name}" data-light="${light}" data-dark="${darkColour}">
<rect width="8" height="8" fill="${light}"/>
<path fill="${darkColour}" d="${dark}"/>
</svg>
`,
  );
}
console.log(`public/boards: ${Object.keys(BOARDS).length} boards`);
