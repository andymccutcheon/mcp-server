import React from 'react';
import AppCard from './AppCard';

const AppGrid = ({ apps, isFavorite, onToggleFavorite }) => {
  if (apps.length === 0) {
    return (
      <div className="grid">
        <p className="no-results">No apps found matching your search.</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {apps.map((app) => (
        <AppCard
          key={app.title}
          app={app}
          isFavorite={isFavorite(app.title)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default AppGrid; 