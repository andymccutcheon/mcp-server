import React from 'react';

const FavoriteButton = ({ appTitle, isFavorite, onToggleFavorite }) => {
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(appTitle);
  };

  return (
    <button
      className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
      onClick={handleClick}
      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    </button>
  );
};

export default FavoriteButton; 