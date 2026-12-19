import type { PieceRenderObject } from 'react-chessboard';

/** The "brot" set: own artwork, drawn by scripts/make-pieces.mjs. */
export const CODES = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'] as const;

/** Image of a piece, e.g. "wN". */
export const pieceSrc = (code: string): string => `/pieces/brot/${code}.svg`;

export const PIECES: PieceRenderObject = Object.fromEntries(
  CODES.map((code) => [
    code,
    (props?: { svgStyle?: React.CSSProperties }) => (
      <img
        src={pieceSrc(code)}
        alt=""
        draggable={false}
        className="rv-piece"
        style={{ width: '100%', height: '100%', display: 'block', ...props?.svgStyle }}
      />
    ),
  ]),
);
