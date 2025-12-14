import { useState } from "react";
import Player from "./components/Player";
import Gameboard from "./components/Gameboard";

function App() {
  const [activePlayer, setActivePlayer] = useState("X");

  const handleSquareSelect = () => {
    setActivePlayer(existingSymbol => existingSymbol == "X" ? "O" : "X");
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player playerName="Player 1" playerSymbol="X" isActive={activePlayer == "X"}/>
          <Player playerName="Player 2" playerSymbol="O" isActive={activePlayer == "O"} />
        </ol>
        <Gameboard activePlayer={activePlayer} onSquareSelect={handleSquareSelect}/>
      </div>
      Logs
    </main>
  );
}

export default App;
