import Player from "./components/Player";
import Gameboard from "./components/Gameboard";

function App() {
  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <Player playerName="Player 1" playerSymbol="X" />
          <Player playerName="Player 2" playerSymbol="O" />
        </ol>
        <Gameboard />
      </div>
      Logs
    </main>
  );
}

export default App;
