"use client";

import { useState, useCallback } from "react";

const BOARD_SIZE = 15;
const WIN_CONDITION = 5;

type Player = "X" | "O" | null;

export default function CaroGame() {
  const [board, setBoard] = useState<Player[][]>(
    Array(BOARD_SIZE)
      .fill(null)
      .map(() => Array(BOARD_SIZE).fill(null))
  );
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");
  const [winner, setWinner] = useState<Player>(null);
  const [winningCells, setWinningCells] = useState<[number, number][]>([]);

  const checkWinner = useCallback(
    (
      board: Player[][],
      row: number,
      col: number,
      player: Player
    ): [number, number][] | null => {
      const directions = [
        [0, 1], // horizontal
        [1, 0], // vertical
        [1, 1], // diagonal right
        [1, -1], // diagonal left
      ];

      for (const [dx, dy] of directions) {
        const cells: [number, number][] = [[row, col]];

        // Check positive direction
        for (let i = 1; i < WIN_CONDITION; i++) {
          const newRow = row + dx * i;
          const newCol = col + dy * i;
          if (
            newRow >= 0 &&
            newRow < BOARD_SIZE &&
            newCol >= 0 &&
            newCol < BOARD_SIZE &&
            board[newRow][newCol] === player
          ) {
            cells.push([newRow, newCol]);
          } else {
            break;
          }
        }

        // Check negative direction
        for (let i = 1; i < WIN_CONDITION; i++) {
          const newRow = row - dx * i;
          const newCol = col - dy * i;
          if (
            newRow >= 0 &&
            newRow < BOARD_SIZE &&
            newCol >= 0 &&
            newCol < BOARD_SIZE &&
            board[newRow][newCol] === player
          ) {
            cells.push([newRow, newCol]);
          } else {
            break;
          }
        }

        if (cells.length >= WIN_CONDITION) {
          return cells;
        }
      }

      return null;
    },
    []
  );

  const handleClick = (row: number, col: number) => {
    if (board[row][col] || winner) return;

    const newBoard = board.map((r) => [...r]);
    newBoard[row][col] = currentPlayer;
    setBoard(newBoard);

    const winCells = checkWinner(newBoard, row, col, currentPlayer);
    if (winCells) {
      setWinner(currentPlayer);
      setWinningCells(winCells);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const resetGame = () => {
    setBoard(
      Array(BOARD_SIZE)
        .fill(null)
        .map(() => Array(BOARD_SIZE).fill(null))
    );
    setCurrentPlayer("X");
    setWinner(null);
    setWinningCells([]);
  };

  const isWinningCell = (row: number, col: number) => {
    return winningCells.some(([r, c]) => r === row && c === col);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
        Game Caro
      </h1>

      <div className="mb-4 text-xl text-white">
        {winner ? (
          <span className="text-yellow-300 font-bold text-2xl animate-pulse">
            Người chơi {winner} thắng!
          </span>
        ) : (
          <span>
            Lượt của:{" "}
            <span
              className={`font-bold ${
                currentPlayer === "X" ? "text-blue-400" : "text-red-400"
              }`}
            >
              {currentPlayer}
            </span>
          </span>
        )}
      </div>

      <div className="bg-amber-100 p-2 rounded-lg shadow-2xl">
        <div
          className="grid gap-0 border-2 border-amber-800"
          style={{
            gridTemplateColumns: `repeat(${BOARD_SIZE}, minmax(0, 1fr))`,
          }}
        >
          {board.map((row, rowIndex) =>
            row.map((cell, colIndex) => (
              <button
                key={`${rowIndex}-${colIndex}`}
                className={`
                  w-8 h-8 sm:w-10 sm:h-10 border border-amber-700
                  flex items-center justify-center text-xl sm:text-2xl font-bold
                  transition-all duration-150
                  ${!cell && !winner ? "hover:bg-amber-200 cursor-pointer" : ""}
                  ${isWinningCell(rowIndex, colIndex) ? "bg-green-400" : "bg-amber-50"}
                  ${cell === "X" ? "text-blue-600" : "text-red-600"}
                `}
                onClick={() => handleClick(rowIndex, colIndex)}
                disabled={!!cell || !!winner}
              >
                {cell}
              </button>
            ))
          )}
        </div>
      </div>

      <button
        onClick={resetGame}
        className="mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-full shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 hover:scale-105"
      >
        Chơi lại
      </button>

      <div className="mt-8 text-white/80 text-center max-w-md">
        <h2 className="font-bold mb-2">Hướng dẫn:</h2>
        <p className="text-sm">
          Hai người chơi lần lượt đánh X và O. Ai có 5 quân liên tiếp theo hàng
          ngang, dọc hoặc chéo sẽ thắng.
        </p>
      </div>
    </div>
  );
}
