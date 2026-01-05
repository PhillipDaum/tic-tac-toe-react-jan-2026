import { useState, useEffect } from "react";
import Square from "./Square";

export default function Board({squares, handleSquareClick}) {
  return (
    <div className="board">
      {squares.map((value, i) => (
        <Square key={i} value={value} onSquareClick={() => handleSquareClick(i)} />
      ))}
    </div>
  );
}
