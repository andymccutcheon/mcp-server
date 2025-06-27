import React from 'react';
import SearchBar from './SearchBar';

const Header = ({ 
  searchTerm, 
  onSearchChange, 
  showFavoritesOnly, 
  onToggleFavoritesFilter 
}) => {
  return (
    <header className="header">
      <h1>Square Marketing AI</h1>
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesFilter={onToggleFavoritesFilter}
      />
    </header>
  );
};

export default Header; 