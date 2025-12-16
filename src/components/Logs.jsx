export default function Logs({turns}){
    return (
        <ol id="log">
            {turns.map((entry) => <li key={`${entry.square.row}-${entry.square.col}`}>
                Player {entry.player} clicked on the cell ({entry.square.row},{entry.square.col})
            </li>)}
        </ol>
    )
}