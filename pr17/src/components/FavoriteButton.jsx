import { useState } from 'react';

function FavoriteButton({ onToggle }) {
  const [isFavorite, setIsFavorite] = useState(false);

  function handleClick() {
    const nextValue = !isFavorite;
    setIsFavorite(nextValue);
    if (onToggle) {
      onToggle(nextValue);
    }
  }

  return (
    <button
      type="button"
      className={`favorite-btn ${isFavorite ? 'is-active' : ''}`}
      onClick={handleClick}
    >
      {isFavorite ? '❤️ В избранном' : '🤍 В избранное'}
    </button>
  );
}

export default FavoriteButton;
