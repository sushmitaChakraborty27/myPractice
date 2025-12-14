import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const currentSymbol = "X";

export default function Gameboard() {
  const [gameBoardValue, setGameBoardValue] = useState(initialGameBoard);

  const setPlayerSymbol = (selectedRow, selectedCol) => {
    console.log("selectedRow : ", selectedRow);
    console.log("selectedCol : ", selectedCol);

    setGameBoardValue((currentValueArr_) => {
      return currentValueArr_.map((rowVal, rowIndex) => {
        if (rowIndex == selectedRow) {
          rowVal.map((colVal, colIndex) => {
            if (colIndex == selectedCol) {
              colVal = currentSymbol;
            }
          });
        }
      });
    });

    currentSymbol = currentSymbol == "X" ? "O" : "X";
  };
  return (
    <ol id="game-board">
      {gameBoardValue.map((rowEntry, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {rowEntry.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => setPlayerSymbol(rowIndex, colIndex)}>
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
