import { Chess, type Square } from 'chess.js';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Chessboard, type Arrow, type ChessboardOptions, type SquareHandlerArgs } from 'react-chessboard';
import type { Color, Label } from '../../shared/types';
import { LabelIcon } from '../icons/LabelIcon';
import { boardUrl, pieceUrl, useTheme } from '../theme';
import { piecesFor } from './pieces';

export interface BoardMove {
  from: string;
  to: string;
  promotion?: string;
}

export interface ReviewBoardProps {
  fen: string;
  orientation: Color;
  lastMove: { from: string; to: string } | null;
  badge: { square: string; label: Label } | null;
  /** Best-move arrow, as UCI (e.g. "g1f3"); null for none. */
  arrowUci: string | null;
  /** Tint of the last-move squares: normal, or a "wrong try" tint. */
  tone?: 'normal' | 'wrong' | 'right';
  /** Whether the side to move may move pieces (drag or tap-tap). */
  interactive: boolean;
  /** Called with a legal move; the parent changes `fen`. */
  onMove(move: BoardMove): void;
}

// Squares are transparent: the picked board image lies under them (on .rv-board).
const LIGHT: React.CSSProperties = { backgroundColor: 'transparent' };
const DARK: React.CSSProperties = { backgroundColor: 'transparent' };
const BOARD_STYLE: React.CSSProperties = { borderRadius: 4, overflow: 'hidden', width: '100%', height: '100%', display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', position: 'relative' };
const NOTATION_LIGHT: React.CSSProperties = { color: 'var(--sq-dark-ink)', fontWeight: 700 };
const NOTATION_DARK: React.CSSProperties = { color: 'var(--sq-light-ink)', fontWeight: 700 };
const ALPHA: React.CSSProperties = { position: 'absolute', zIndex: 3, pointerEvents: 'none', bottom: 1, right: 3, fontSize: 'max(9px, calc(var(--bs) * 0.02))', userSelect: 'none' };
const NUMERIC: React.CSSProperties = { position: 'absolute', zIndex: 3, pointerEvents: 'none', top: 2, left: 3, fontSize: 'max(9px, calc(var(--bs) * 0.02))', userSelect: 'none' };
const ARROW_OPTIONS = {
  colors: { default: '#f7a23b', shift: '#f7a23b', ctrl: '#f7a23b', alt: '#f7a23b', meta: '#f7a23b' },
  color: '#f7a23b',
  secondaryColor: '#f7a23b',
  tertiaryColor: '#f7a23b',
  arrowLengthReducerDenominator: 6,
  sameTargetArrowLengthReducerDenominator: 4,
  arrowWidthDenominator: 6,
  activeArrowWidthMultiplier: 0.9,
  opacity: 0.85,
  activeOpacity: 0.6,
  arrowStartOffset: 0.15,
};
const ARROW_COLOR = '#f7a23b';

function legalMoves(fen: string, from: string): { to: string; capture: boolean }[] {
  try {
    return new Chess(fen).moves({ square: from as Square, verbose: true }).map((m) => ({ to: m.to, capture: !!m.captured }));
  } catch {
    return [];
  }
}

function legalTargets(fen: string, from: string): string[] {
  return legalMoves(fen, from).map((m) => m.to);
}

function toMove(fen: string): 'w' | 'b' {
  return fen.split(' ')[1] === 'b' ? 'b' : 'w';
}

function isPromotion(fen: string, from: string, to: string): boolean {
  try {
    const p = new Chess(fen).get(from as Square);
    return !!p && p.type === 'p' && (to[1] === '8' || to[1] === '1');
  } catch {
    return false;
  }
}

/** The board. Memoised: it re-renders only when what it shows changes, never on report updates. */
/** The badge sits over the square's top-right corner, but stays on the board at its top and right edges. */
function badgeClass(square: string, orientation: 'white' | 'black'): string {
  const right = orientation === 'white' ? square[0] === 'h' : square[0] === 'a';
  const top = orientation === 'white' ? square[1] === '8' : square[1] === '1';
  return `rv-badge${right ? ' at-right' : ''}${top ? ' at-top' : ''}`;
}

interface Drag {
  pointerId: number;
  from: string;
  /** The piece was already selected before this press: releasing on it again deselects. */
  wasSelected: boolean;
  size: number;
  x: number;
  y: number;
  frame: number;
}

export const ReviewBoard = memo(function ReviewBoard({ fen, orientation, lastMove, badge, arrowUci, tone = 'normal', interactive, onMove }: ReviewBoardProps) {
  const theme = useTheme();
  const [selected, setSelected] = useState<string | null>(null);
  // A move made by dragging lands where the piece was dropped: the next position is not animated.
  const droppedRef = useRef(false);
  const [animate, setAnimate] = useState(true);
  // A new position clears any selection.
  const [prevFen, setPrevFen] = useState(fen);
  if (prevFen !== fen) {
    setPrevFen(fen);
    setSelected(null);
    setAnimate(!droppedRef.current);
    droppedRef.current = false;
  }
  const onMoveRef = useRef(onMove);
  useEffect(() => {
    onMoveRef.current = onMove;
  }, [onMove]);

  const moves = useMemo(() => (selected ? legalMoves(fen, selected) : []), [fen, selected]);
  const targets = useMemo(() => moves.map((m) => m.to), [moves]);

  const tryMove = useCallback(
    (from: string, to: string): boolean => {
      if (!legalTargets(fen, from).includes(to)) return false;
      onMoveRef.current({ from, to, ...(isPromotion(fen, from, to) ? { promotion: 'q' } : {}) });
      return true;
    },
    [fen],
  );

  // Own drag: the piece follows the pointer through a transform written once per frame, so no
  // React render runs while it moves. The board library only draws pieces and animates moves.
  const boardRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLImageElement>(null);
  const hoverRef = useRef<HTMLDivElement>(null);
  const liftRef = useRef<HTMLStyleElement>(null);
  const dragRef = useRef<Drag | null>(null);

  const squareAt = useCallback(
    (clientX: number, clientY: number): string | null => {
      const r = boardRef.current?.getBoundingClientRect();
      if (!r) return null;
      const size = r.width / 8;
      const col = Math.floor((clientX - r.left) / size);
      const row = Math.floor((clientY - r.top) / size);
      if (col < 0 || col > 7 || row < 0 || row > 7) return null;
      const file = orientation === 'white' ? col : 7 - col;
      const rank = orientation === 'white' ? 8 - row : row + 1;
      return `${'abcdefgh'[file]}${rank}`;
    },
    [orientation],
  );

  const squareOrigin = useCallback(
    (square: string): { x: number; y: number; size: number } | null => {
      const r = boardRef.current?.getBoundingClientRect();
      if (!r) return null;
      const size = r.width / 8;
      const file = square.charCodeAt(0) - 97;
      const rank = Number(square[1]);
      const col = orientation === 'white' ? file : 7 - file;
      const row = orientation === 'white' ? 8 - rank : rank - 1;
      return { x: col * size, y: row * size, size };
    },
    [orientation],
  );

  const paint = useCallback(() => {
    const d = dragRef.current;
    if (!d) return;
    d.frame = 0;
    const ghost = ghostRef.current;
    if (ghost) ghost.style.transform = `translate3d(${d.x - d.size / 2}px, ${d.y - d.size / 2}px, 0)`;
    const hover = hoverRef.current;
    const sq = squareAt(d.x, d.y);
    const o = sq ? squareOrigin(sq) : null;
    if (hover) {
      if (o) {
        hover.style.transform = `translate(${o.x}px, ${o.y}px)`;
        hover.style.width = hover.style.height = `${o.size}px`;
        hover.style.display = 'block';
      } else hover.style.display = 'none';
    }
  }, [squareAt, squareOrigin]);

  /** Ends the drag; `keepGhost` leaves the piece on its drop square until the board has redrawn. */
  const endDrag = useCallback((keepGhost: boolean) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (d?.frame) cancelAnimationFrame(d.frame);
    if (hoverRef.current) hoverRef.current.style.display = 'none';
    boardRef.current?.classList.remove('is-dragging');
    const clear = () => {
      if (dragRef.current) return;
      if (ghostRef.current) ghostRef.current.style.display = 'none';
      if (liftRef.current) liftRef.current.textContent = '';
    };
    if (keepGhost) requestAnimationFrame(() => requestAnimationFrame(clear));
    else clear();
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive) return;
      if (e.button !== 0) {
        if (dragRef.current) endDrag(false);
        return;
      }
      if (dragRef.current) return;
      const sq = squareAt(e.clientX, e.clientY);
      if (!sq) return;
      e.preventDefault();
      // Tap-tap: a press on a legal target of the selected piece makes the move (animated).
      if (selected && selected !== sq && targets.includes(sq)) {
        setSelected(null);
        tryMove(selected, sq);
        return;
      }
      let piece: { color: string; type: string } | undefined;
      try {
        piece = new Chess(fen).get(sq as Square) || undefined;
      } catch {
        piece = undefined;
      }
      if (!piece || piece.color !== toMove(fen)) {
        setSelected(null);
        return;
      }
      const o = squareOrigin(sq);
      const ghost = ghostRef.current;
      if (!o || !ghost) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = { pointerId: e.pointerId, from: sq, wasSelected: selected === sq, size: o.size, x: e.clientX, y: e.clientY, frame: 0 };
      ghost.src = pieceUrl(theme.pieces.id, `${piece.color}${piece.type.toUpperCase()}`);
      ghost.style.width = ghost.style.height = `${o.size}px`;
      ghost.style.display = 'block';
      if (liftRef.current) liftRef.current.textContent = `.rv-board [data-square="${sq}"] [data-piece] { opacity: 0 !important; }`;
      boardRef.current?.classList.add('is-dragging');
      paint();
      if (selected !== sq) setSelected(sq);
    },
    [interactive, squareAt, squareOrigin, selected, targets, tryMove, fen, paint, endDrag, theme.pieces.id],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d || e.pointerId !== d.pointerId) return;
      d.x = e.clientX;
      d.y = e.clientY;
      if (!d.frame) d.frame = requestAnimationFrame(paint);
    },
    [paint],
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d || e.pointerId !== d.pointerId) return;
      const to = squareAt(e.clientX, e.clientY);
      if (to && to !== d.from && legalTargets(fen, d.from).includes(to)) {
        const o = squareOrigin(to);
        const r = boardRef.current?.getBoundingClientRect();
        if (o && r && ghostRef.current) ghostRef.current.style.transform = `translate3d(${r.left + o.x}px, ${r.top + o.y}px, 0)`;
        droppedRef.current = true;
        endDrag(true);
        setSelected(null);
        tryMove(d.from, to);
        return;
      }
      endDrag(false);
      // Released where it started: a click. A second click on the selected piece deselects it.
      if (to === d.from) {
        if (d.wasSelected) setSelected(null);
      } else setSelected(null);
    },
    [squareAt, squareOrigin, fen, endDrag, tryMove],
  );

  const onPointerCancel = useCallback(() => {
    if (dragRef.current) endDrag(false);
  }, [endDrag]);

  // A position that changes mid-drag (e.g. the opponent's reply) drops the drag.
  useEffect(() => {
    if (dragRef.current) endDrag(false);
  }, [fen, endDrag]);

  const squareRenderer = useCallback(
    ({ square, children }: SquareHandlerArgs & { children?: React.ReactNode }) => {
      const isLast = !!lastMove && (lastMove.from === square || lastMove.to === square);
      const cls = ['rv-sq'];
      if (isLast) cls.push(`is-last tone-${tone}`);
      // Like a review board: the move's squares take the colour of its label.
      if (isLast && tone === 'normal' && badge && badge.square === lastMove.to) cls.push(`lab-${badge.label}`);
      if (square === selected) cls.push('is-selected');
      const target = moves.find((m) => m.to === square);
      return (
        <div className={cls.join(' ')} data-sq={square}>
          {children}
          {target && <span className={target.capture ? 'rv-ring' : 'rv-dot'} aria-hidden="true" />}
          {badge && badge.square === square && (
            <span className={badgeClass(square, orientation)} data-testid="board-badge" data-label={badge.label}>
              <LabelIcon label={badge.label} size={24} />
            </span>
          )}
        </div>
      );
    },
    [lastMove, tone, selected, moves, badge, orientation],
  );

  const arrows = useMemo<Arrow[]>(() => (arrowUci ? [{ startSquare: arrowUci.slice(0, 2), endSquare: arrowUci.slice(2, 4), color: ARROW_COLOR }] : []), [arrowUci]);

  const options = useMemo<ChessboardOptions>(
    () => ({
      id: 'review',
      position: fen,
      boardOrientation: orientation,
      pieces: piecesFor(theme.pieces.id),
      boardStyle: BOARD_STYLE,
      lightSquareStyle: LIGHT,
      darkSquareStyle: DARK,
      lightSquareNotationStyle: NOTATION_LIGHT,
      darkSquareNotationStyle: NOTATION_DARK,
      alphaNotationStyle: ALPHA,
      numericNotationStyle: NUMERIC,
      animationDurationInMs: 170,
      showAnimations: animate,
      allowDragging: false,
      allowDrawingArrows: false,
      arrows,
      arrowOptions: ARROW_OPTIONS,
      clearArrowsOnPositionChange: false,
      squareRenderer,
    }),
    [fen, orientation, animate, arrows, squareRenderer, theme.pieces.id],
  );

  // The board library makes every piece a Tab stop. Moves are stepped with the move list and the
  // arrow keys, so the board's pieces are taken out of the Tab order.
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const untab = () => el.querySelectorAll('[tabindex="0"]').forEach((n) => n.setAttribute('tabindex', '-1'));
    untab();
    const obs = new MutationObserver(untab);
    obs.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ['tabindex'] });
    return () => obs.disconnect();
  }, []);

  const boardStyle = useMemo(
    () =>
      ({
        backgroundImage: `url(${boardUrl(theme.board.id)})`,
        '--sq-light': theme.board.light,
        '--sq-dark': theme.board.dark,
        '--sq-light-ink': theme.board.light,
        '--sq-dark-ink': theme.board.dark,
      }) as React.CSSProperties,
    [theme.board],
  );

  return (
    <div
      className={`rv-board${interactive ? ' is-interactive' : ''}`}
      data-testid="board"
      data-fen={fen}
      data-turn={toMove(fen)}
      data-pieces={theme.pieces.id}
      data-board-theme={theme.board.id}
      style={boardStyle}
      ref={boardRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onLostPointerCapture={onPointerCancel}
    >
      <style ref={liftRef} />
      <Chessboard options={options} />
      <div className="rv-hover" ref={hoverRef} aria-hidden="true" />
      {createPortal(<img className="rv-ghost" ref={ghostRef} alt="" draggable={false} aria-hidden="true" />, document.body)}
    </div>
  );
});
