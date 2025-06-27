import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AppGrid from './components/AppGrid';
import { useFavorites } from './hooks/useFavorites';
import { useSearch } from './hooks/useSearch';
import appsData from './data/apps.json';

function App() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { searchTerm, setSearchTerm, filteredApps } = useSearch(apps, favorites, showFavoritesOnly);

  // Load apps data
  useEffect(() => {
    try {
      setApps(appsData);
      setLoading(false);
    } catch (err) {
      setError('Failed to load app data');
      setLoading(false);
    }
  }, []);

  const handleToggleFavoritesFilter = () => {
    setShowFavoritesOnly(!showFavoritesOnly);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="grid">
          <p className="no-results">Loading apps...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="grid">
          <p className="no-results">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesFilter={handleToggleFavoritesFilter}
      />
      <AppGrid
        apps={filteredApps}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}

export default App; 