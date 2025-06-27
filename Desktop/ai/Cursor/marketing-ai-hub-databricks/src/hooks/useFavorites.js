import { useState, useEffect, useCallback } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('appFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('appFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = useCallback((appTitle) => {
    return favorites.includes(appTitle);
  }, [favorites]);

  const toggleFavorite = useCallback((appTitle) => {
    setFavorites(prev => {
      const index = prev.indexOf(appTitle);
      if (index > -1) {
        // Remove from favorites
        return prev.filter(title => title !== appTitle);
      } else {
        // Add to favorites
        return [...prev, appTitle];
      }
    });
  }, []);

  return {
    favorites,
    isFavorite,
    toggleFavorite
  };
}; 