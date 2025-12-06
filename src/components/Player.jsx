import { useState } from "react";

export default function Player({ name, symbol, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(name);

  function handleEditClick() {
    setIsEditing(prev => !prev);

    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  let content = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    content = (
      <input
        type="text"
        value={playerName}
        onChange={handleChange}
        required
      />
    );
  }

  return (
    <li className={isActive ? "active" : ""}>
      {content}
      <span className="player-symbol">{symbol}</span>
      <button onClick={handleEditClick}>
        {isEditing ? "Save" : "Edit"}
      </button>
    </li>
  );
}
