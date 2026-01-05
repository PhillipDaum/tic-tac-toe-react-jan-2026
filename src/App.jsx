import { useState} from "react";
import "./reset.css";
import "./App.css";
import Board from "./components/Board";
import { calculateWinner } from "./utils/gameLogic";

function App() {
  const [xIsNext, setXisNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [history, setHistory] = useState([]);
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(square => square !== null);
  
  const status = winner 
    ? `Player ${winner} wins!`
    : isDraw 
    ? "It's a draw!"
    : `Player ${xIsNext ? 'X' : 'O'} your turn!`;


  const handleSquareClick = (i) => {
    if (squares[i]) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXisNext(!xIsNext);
  };

  return (
    <div className="content-wrapper">
      <h1>Tic-Tac-Toe</h1>
      <div className="game-info">
        <div className="board-container">
          <h2 className="alert">{status}</h2>
          <Board squares={squares} handleSquareClick={handleSquareClick} />
        </div>
        <div className="game-history-container">
          <h2>Game History</h2>
          {/* Game history goes here */}
          <div className="game-history"></div>
        </div>
      </div>
      <h2 className="alert"></h2> {/* add variable for player that wins */}
    </div>
  );
}

export default App;
