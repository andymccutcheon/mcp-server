import { Tool } from '../../types';
import ToolCard from '../cards/ToolCard';

interface ToolGridProps {
  tools: Tool[];
  favorites: string[];
  onFavoriteToggle: (toolId: string) => void;
}

export default function ToolGrid({ 
  tools, 
  favorites, 
  onFavoriteToggle
}: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-xxl text-center">
        <div className="text-6xl mb-lg">🔍</div>
        <h2 className="text-xl font-medium text-text-dark mb-md">No tools found</h2>
        <p className="text-square-gray-dark max-w-md">
          Try adjusting your search criteria or filters to find the tools you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
      {tools.map((tool) => (
        <ToolCard
          key={tool.id}
          tool={tool}
          isFavorited={favorites.includes(tool.id)}
          onFavoriteToggle={onFavoriteToggle}
        />
      ))}
    </div>
  );
} 