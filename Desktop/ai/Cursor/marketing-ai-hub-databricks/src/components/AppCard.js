import React from 'react';
import FavoriteButton from './FavoriteButton';

const AppCard = ({ app, isFavorite, onToggleFavorite }) => {
  return (
    <div className="card-wrapper">
      <a className="card" href={app.link} target="_blank" rel="noopener noreferrer">
        <FavoriteButton
          appTitle={app.title}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
        <img className="app-logo" src={app.icon} alt={`${app.title} icon`} />
        <h2 className="app-title">{app.title}</h2>
        <p className="app-description">{app.description}</p>
      </a>
    </div>
  );
};

export default AppCard; 