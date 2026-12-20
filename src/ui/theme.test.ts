import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { BOARDS, PIECE_SETS, pieceUrl } from './theme';
import { CODES } from './review/pieces';

describe('themes', () => {
  it('lists the built-in piece sets and boards, each with all its files', () => {
    expect(PIECE_SETS.map((p) => p.id)).toEqual(expect.arrayContaining(['brot', 'classic', 'staunty']));
    expect(BOARDS.map((b) => b.id)).toEqual(expect.arrayContaining(['green', 'brown']));
    for (const p of PIECE_SETS) {
      const files = readdirSync(`public/pieces/${p.id}`);
      for (const c of CODES) {
        expect(existsSync(`public${pieceUrl(p.id, c)}`), `${p.id} ${c}`).toBe(true);
        expect(files, `${p.id} must contain case-exact ${c}.svg`).toContain(`${c}.svg`);
      }
    }
    for (const b of BOARDS) {
      expect(readFileSync(`public/boards/${b.id}.svg`, 'utf8')).toContain('<svg');
      expect(b.light).toMatch(/^#[0-9a-f]{6}$/i);
      expect(b.dark).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});
