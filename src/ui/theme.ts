import { useSyncExternalStore } from 'react';
import index from './themeIndex.json';

/** Board and piece set the user picked. The lists come from public/boards and public/pieces (see scripts/themes-index.mjs). */
export interface PieceSet {
  id: string;
  name: string;
}
export interface BoardTheme {
  id: string;
  name: string;
  /** Square colours, used for the coordinates. */
  light: string;
  dark: string;
}
export interface Theme {
  pieces: PieceSet;
  board: BoardTheme;
}

export const PIECE_SETS: readonly PieceSet[] = index.pieces;
export const BOARDS: readonly BoardTheme[] = index.boards;
const DEFAULT_PIECES = 'staunty';
const DEFAULT_BOARD = 'green';
const PIECES_KEY = 'brotboard.pieces';
const BOARD_KEY = 'brotboard.board';

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function pick<T extends { id: string }>(list: readonly T[], id: string | null, fallback: string): T {
  return list.find((t) => t.id === id) ?? list.find((t) => t.id === fallback) ?? list[0]!;
}

let current: Theme = { pieces: pick(PIECE_SETS, read(PIECES_KEY), DEFAULT_PIECES), board: pick(BOARDS, read(BOARD_KEY), DEFAULT_BOARD) };
const listeners = new Set<() => void>();

export function getTheme(): Theme {
  return current;
}

export function setTheme(change: { pieces?: string; board?: string }): void {
  const next: Theme = {
    pieces: change.pieces ? pick(PIECE_SETS, change.pieces, DEFAULT_PIECES) : current.pieces,
    board: change.board ? pick(BOARDS, change.board, DEFAULT_BOARD) : current.board,
  };
  if (next.pieces === current.pieces && next.board === current.board) return;
  current = next;
  try {
    localStorage.setItem(PIECES_KEY, next.pieces.id);
    localStorage.setItem(BOARD_KEY, next.board.id);
  } catch {
    // Private mode: the choice lasts until the app closes.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void): () => void {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, getTheme);
}

/** Image of a piece, e.g. "wN", in the given set. */
export const pieceUrl = (set: string, code: string): string => `/pieces/${set}/${code}.svg`;
export const boardUrl = (board: string): string => `/boards/${board}.svg`;
