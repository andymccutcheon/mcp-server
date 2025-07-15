import { Tool } from '../../types';
import ToolGrid from './ToolGrid';

interface FavoritesPageProps {
  tools: Tool[];
  favorites: string[];
  onFavoriteToggle: (toolId: string) => void;
}

export default function FavoritesPage({
  tools,
  favorites,
  onFavoriteToggle
}: FavoritesPageProps) {
  // Filter tools to show only favorites
  const favoritedTools = tools.filter(tool => favorites.includes(tool.id));
  
  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">
          My Favorites
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Your collection of favorite tools and resources that you've saved for quick access.
        </p>
        
        {favoritedTools.length > 0 ? (
          <div className="mt-4 text-sm text-gray-500">
            Showing {favoritedTools.length} favorite {favoritedTools.length === 1 ? 'tool' : 'tools'}
          </div>
        ) : (
          <div className="mt-6 bg-yellow-50 border border-yellow-100 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">☆</span>
              <h3 className="text-lg font-medium text-gray-900">No favorites yet</h3>
            </div>
            <p className="text-gray-600">
              You haven't added any tools to your favorites yet. Browse the available tools and click the star icon to add them to your favorites.
            </p>
          </div>
        )}
      </div>

      {/* Favorited Tools Grid */}
      {favoritedTools.length > 0 && (
        <ToolGrid
          tools={favoritedTools}
          favorites={favorites}
          onFavoriteToggle={onFavoriteToggle}
        />
      )}
    </div>
  );
} 