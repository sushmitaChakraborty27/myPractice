export default function Gameover({winner, forRematch}){
    return (
        <div id="game-over">
            <h2>Game Over !</h2>
            {winner && <p>{winner} Won !</p>}
            {!winner && <p>DRAW</p>}
            <p><button onClick={forRematch}>Rematch</button></p>
        </div>
    )
}