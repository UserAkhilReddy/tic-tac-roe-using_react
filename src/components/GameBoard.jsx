export default function GameBoard({ turns, onSelectSquare }) {
  
  const board = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];

  for (const turn of turns) {
    const { row, column } = turn.square;
    board[row][column] = turn.player;
  }

  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((value, colIndex) => (
              <li key={colIndex}>
                <button
                  onClick={() => onSelectSquare(rowIndex, colIndex)}
                >
                  {value}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
