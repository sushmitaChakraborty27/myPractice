export default function Gameboard({activePlayer, onSquareSelect, gameBoardValue}) {
  //const [gameBoardValue, setGameBoardValue] = useState(initialGameBoard);

  const handleSelectSquare = (selectedRow, selectedCol) => {
    console.log("selectedRow : ", selectedRow);
    console.log("selectedCol : ", selectedCol);

    //updating the previous array by copying the prev value
    /*setGameBoardValue(existingValueArr => {
      const updatedBoardArr_ = [...existingValueArr.map((innerArray) => [...innerArray])];
      updatedBoardArr_[selectedRow][selectedCol] = activePlayer;
      return updatedBoardArr_;
    })*/

    onSquareSelect(selectedRow, selectedCol);
    //setCurrentSymbol(existingSymbol => existingSymbol == "X" ? "O" : "X");

    //updating the previous value
    /* setGameBoardValue((currentValueArr_) => {
      return currentValueArr_.map((rowVal, rowIndex) => {
        if (rowIndex == selectedRow) {
          return rowVal.map((colVal, colIndex) => {
            if (colIndex == selectedCol) {
              return activePlayer;
            }else{
              return colVal;
            }
          });
        }else{
          return rowVal;
        }
      });
    }); */

    
  };
  return (
    <ol id="game-board">
      {gameBoardValue.map((rowEntry, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {rowEntry.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => handleSelectSquare(rowIndex, colIndex)} disabled={playerSymbol == "X" || playerSymbol == "O"}>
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
