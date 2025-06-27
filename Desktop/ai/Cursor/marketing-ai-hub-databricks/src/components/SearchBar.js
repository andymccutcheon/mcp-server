import React from 'react';

const SearchBar = ({ 
  searchTerm, 
  onSearchChange, 
  showFavoritesOnly, 
  onToggleFavoritesFilter 
}) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      // Search is handled by onChange, but we can add additional logic here if needed
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-bar"
        placeholder="Search tools..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button type="button" className="search-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </button>
      <button
        type="button"
        className={`favorites-filter-btn ${showFavoritesOnly ? 'active' : ''}`}
        onClick={onToggleFavoritesFilter}
        title={showFavoritesOnly ? 'Show all apps' : 'Show favorites only'}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    </div>
  );
};

export default SearchBar; 