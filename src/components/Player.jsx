import { useState } from "react";

export default function Player({ playerName, playerSymbol, isActive, onPlayerNameChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newPlayerName, setPlayerName] = useState(playerName);

  const handleEditClick = () => {
    //setIsEditing(stateflag);
    setIsEditing((editingRecentVal) => !editingRecentVal); //using the updater function to get the most recent value

    if(isEditing){ //as this will take the last value, which will be true if last action was save
      onPlayerNameChange(playerSymbol, newPlayerName);
    }
    
  };

  const updatingPlayerName = (e) => {
    e.preventDefault();
    console.log(e.target.value);
    setPlayerName(e.target.value);
  };

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {isEditing ? (
          <input
            type="text"
            value={newPlayerName}
            onChange={updatingPlayerName}
            required
          />
        ) : (
          <span className="player-name">{newPlayerName}</span>
        )}

        <span className="player-symbol">{playerSymbol}</span>
      </span>

      <button onClick={() => handleEditClick()}>
        {isEditing ? "Save" : "Edit"}
      </button>
    </li>
  );
}
