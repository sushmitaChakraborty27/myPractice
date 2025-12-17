import { useState } from "react";
import Player from "./components/Player";
import Gameboard from "./components/Gameboard";
import Gameover from "./components/Gameover";
import Logs from "./components/Logs";
import { WINNING_COMBINATIONS } from "./winning-combinations";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function App() {
  const [gameTurn, setGameTurn] = useState([]);
  const [playerNameObj, setPlayerNameObj] = useState({
    "X" : "Player 1",
    "O" : "Player 2"
  });
  //const [winner, setWinner] = useState();

  let winner = undefined;
  //const [activePlayer, setActivePlayer] = useState("X");

  //create the gameboard value a derived state from the turns state
  //let gameBoardValue = initialGameBoard;
  let gameBoardValue = JSON.parse(JSON.stringify(initialGameBoard));
  for(let entry of gameTurn){
    let {square, player} = entry;
    let {row, col} = square;

    //set in the game board
    gameBoardValue[row][col] = player;
  }

  //check if the winning combination is met
  let comboCount = 0;
  for(let entry of WINNING_COMBINATIONS){
    console.log(entry);
    let symb_sq1 = gameBoardValue[entry[0].row][entry[0].column];
    let symb_sq2 = gameBoardValue[entry[1].row][entry[1].column];
    let symb_sq3 = gameBoardValue[entry[2].row][entry[2].column];

    if(symb_sq1 && symb_sq2 && symb_sq3){
      let winnerFoundFlag = symb_sq1 == symb_sq2 && symb_sq1 == symb_sq3;
      if(winnerFoundFlag){
        //winner = symb_sq1; //as all the symbols are same, this gives SYMBOL
        winner = playerNameObj[symb_sq1]; //as all the symbols are same, this gives NAME
        console.log("WINNER FOUND !!!");
        break;
      }
    }
  }

  function getActivePlayer(providedGameTurn){
    let activePlayer = "X"; //default symbol, also because by this the turn start (see the useState)

    if(providedGameTurn.length > 0){
      activePlayer = providedGameTurn[0].player == "X" ? "O" : "X";
    }
    return activePlayer;
  }

  //get the activePlayer
  let activePlayer = getActivePlayer(gameTurn);

  const handleSquareSelect = (selectedRow, selectedCol) => {
    //set the next player symbol
    //setActivePlayer(existingSymbol => existingSymbol == "X" ? "O" : "X");

    //set the board turn
    setGameTurn(prevTurnArr_ => {

      let currentSymbol = getActivePlayer(prevTurnArr_);

      const currentTurnObj = {
        "square" : {
          "row" : selectedRow,
          "col" : selectedCol
        },
        "player" : currentSymbol
      }
      const newTurnArr_ = [currentTurnObj,...prevTurnArr_];
      return newTurnArr_;
    })
  }

  const onSelectRematch = () => {
    setGameTurn([]);
  }

  const onPlayerUpdate = (symbol, playerNameProvided) =>{
    setPlayerNameObj(oldPlayerNameObj => {
      let newPlayerNameObj = {...oldPlayerNameObj,
        [symbol] : playerNameProvided
      }

      return newPlayerNameObj;
    })
  }

  let hasDraw = (!winner && gameTurn.length == 9) //no winner found and also the turn is 9 now

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player playerName="Player 1" playerSymbol="X" isActive={activePlayer == "X"} onPlayerNameChange={onPlayerUpdate}/>
          <Player playerName="Player 2" playerSymbol="O" isActive={activePlayer == "O"} onPlayerNameChange={onPlayerUpdate} />
        </ol>
        {(winner || hasDraw) && <Gameover winner={winner} forRematch={onSelectRematch}/>}
        <Gameboard activePlayer={activePlayer} onSquareSelect={handleSquareSelect} gameBoardValue={gameBoardValue}/>
      </div>
      <Logs turns={gameTurn}/>
    </main>
  );
}

export default App;
