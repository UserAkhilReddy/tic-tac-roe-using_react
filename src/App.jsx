import { useState } from "react";
import Player from "./components/Player.jsx";
import GameBoard from "./components/GameBoard.jsx";
import Log from "./components/Log.jsx";
import { checkWinner } from "./components/checkWinner.js";
import "./App.css";
import {WINNING_COMBINATIONS} from "./components/winning-combinations.js"

function derivedActivePlayer(gameTurns) {
  let currentPlayer = "X";

  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currentPlayer = "O";
  }

  return currentPlayer;
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = derivedActivePlayer(gameTurns);

  const board = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];

  for (const turn of gameTurns) {
    const { row, column } = turn.square;
    board[row][column] = turn.player;
  }

  const winner = checkWinner(board);
  const isDraw = !winner && gameTurns.length === 9;

  const [players, setPlayers] = useState({
    X: "Player 1",
    O: "Player 2",
  });

  function handleNameChange(symbol, newName) {
    setPlayers((prev) => ({ ...prev, [symbol]: newName }));
  }

  function handleSelectSquare(row, column) {
    if (winner || isDraw) return;

    if (board[row][column] !== null) return;

    setGameTurns((prevTurns) => {
      return [{ square: { row, column }, player: activePlayer }, ...prevTurns];
    });
  }

  function handleRestart() {
    setGameTurns([]);
  }

  return (
    <main>
      <div id="game-container">
        {(winner || isDraw) && (
          <div id="game-over">
            <h2>Game Over!</h2>
            {winner && <p>{winner} wins! 🎉</p>}
            {isDraw && <p>It's a draw 🤝</p>}
            <button onClick={handleRestart}>Restart</button>
          </div>
        )}

        <ol id="players" className="highlight-player">
          <Player
            name={players.X}
            symbol="X"
            isActive={activePlayer === "X"}
            onChangeName={handleNameChange}
          />

          <Player
            name={players.O}
            symbol="O"
            isActive={activePlayer === "O"}
            onChangeName={handleNameChange}
          />
        </ol>

        <GameBoard turns={gameTurns} onSelectSquare={handleSelectSquare} />
      </div>

      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
