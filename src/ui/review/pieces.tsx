import type { PieceRenderObject } from 'react-chessboard';
import { pieceUrl } from '../theme';

/** Piece sets live in public/pieces/<set>/ (one SVG per piece); the user picks one (see ../theme.ts). */
export const CODES = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'] as const;

const cache = new Map<string, PieceRenderObject>();

/** The board library's piece renderers for one set (made once per set, so the board can memoise). */
export function piecesFor(set: string): PieceRenderObject {
  let pieces = cache.get(set);
  if (!pieces) {
    pieces = Object.fromEntries(
      CODES.map((code) => [
        code,
        (props?: { svgStyle?: React.CSSProperties }) => (
          <img
            src={pieceUrl(set, code)}
            alt=""
            draggable={false}
            className="rv-piece"
            style={{ width: '100%', height: '100%', display: 'block', ...props?.svgStyle }}
          />
        ),
      ]),
    );
    cache.set(set, pieces);
  }
  return pieces;
}
