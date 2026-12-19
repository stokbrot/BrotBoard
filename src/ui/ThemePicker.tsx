import { BOARDS, PIECE_SETS, boardUrl, pieceUrl, setTheme, useTheme } from './theme';

/** Board and piece set choice (in the account menu). Each tile shows a corner of the board with a piece on it. */
export function ThemePicker() {
  const theme = useTheme();
  return (
    <section className="theme-picker" aria-labelledby="theme-title" data-testid="theme-picker">
      <h3 id="theme-title" className="theme-title">
        Board &amp; pieces
      </h3>
      <div className="theme-row" role="radiogroup" aria-label="Pieces">
        {PIECE_SETS.map((p) => (
          <Tile
            key={p.id}
            name={p.name}
            board={theme.board.id}
            piece={pieceUrl(p.id, 'wN')}
            checked={p.id === theme.pieces.id}
            onPick={() => setTheme({ pieces: p.id })}
            testId={`pieces-${p.id}`}
          />
        ))}
      </div>
      <div className="theme-row" role="radiogroup" aria-label="Board">
        {BOARDS.map((b) => (
          <Tile
            key={b.id}
            name={b.name}
            board={b.id}
            piece={pieceUrl(theme.pieces.id, 'bQ')}
            checked={b.id === theme.board.id}
            onPick={() => setTheme({ board: b.id })}
            testId={`board-${b.id}`}
          />
        ))}
      </div>
    </section>
  );
}

function Tile({ name, board, piece, checked, onPick, testId }: { name: string; board: string; piece: string; checked: boolean; onPick(): void; testId: string }) {
  return (
    <button type="button" role="radio" aria-checked={checked} className={`theme-tile${checked ? ' is-checked' : ''}`} onClick={onPick} data-testid={testId}>
      <span className="theme-swatch" style={{ backgroundImage: `url(${boardUrl(board)})` }}>
        <img src={piece} alt="" draggable={false} />
      </span>
      <span className="theme-name">{name}</span>
    </button>
  );
}
