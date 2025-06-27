import { useState, useEffect, useMemo } from 'react';

export const useSearch = (apps, favorites, showFavoritesOnly) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Filter apps based on search and favorites
  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const title = app.title.toLowerCase();
      const description = app.description.toLowerCase();
      const search = debouncedSearchTerm.toLowerCase().trim();
      
      const matchesSearch = !search || title.includes(search) || description.includes(search);
      const matchesFavorites = !showFavoritesOnly || favorites.includes(app.title);
      
      return matchesSearch && matchesFavorites;
    });
  }, [apps, debouncedSearchTerm, showFavoritesOnly, favorites]);

  return {
    searchTerm,
    setSearchTerm,
    filteredApps
  };
}; 