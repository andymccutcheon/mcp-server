import { Tool } from '../../types';
import Button from '../common/Button';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';

interface ToolCardProps {
  tool: Tool;
  isFavorited?: boolean;
  onFavoriteToggle?: (toolId: string) => void;
}

export default function ToolCard({ 
  tool, 
  isFavorited = false, 
  onFavoriteToggle
}: ToolCardProps) {
  const navigate = useNavigate();
  
  const handleCardClick = () => {
    // Navigate to the product's dedicated page
    navigate(`/product/${tool.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onFavoriteToggle) {
      onFavoriteToggle(tool.id);
    }
  };

  const handlePrimaryAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (tool.links.primary) {
      window.open(tool.links.primary, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div 
      className={clsx(
        'product-card',
        tool.category === 'Live Prototypes' ? 'relative' : ''
      )}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      {/* Header with icon and favorite button */}
      <div className={clsx(
        'flex justify-between mb-md',
        tool.category === 'Live Prototypes' 
          ? 'flex-col gap-md' 
          : 'flex-row items-start'
      )}>
        <div className={clsx(
          'flex gap-md',
          tool.category === 'Live Prototypes' 
            ? 'flex-col' 
            : 'flex-row'
        )}>
          {tool.icon.startsWith('http') ? (
            <img 
              src={tool.icon} 
              alt={`${tool.name} icon`}
              className={clsx(
                'object-cover flex-shrink-0 rounded-full',
                tool.category === 'Live Prototypes' 
                  ? 'w-32 h-32' 
                  : 'w-8 h-8'
              )}
              onError={(e) => {
                // Fallback to emoji if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : (
            <span 
              className={clsx(
                'flex-shrink-0 flex items-center justify-center rounded-full bg-gray-100',
                tool.category === 'Live Prototypes' 
                  ? 'text-6xl w-32 h-32' 
                  : 'text-2xl w-8 h-8'
              )} 
              role="img" 
              aria-label="Tool icon"
            >
              {tool.icon}
            </span>
          )}
          {tool.icon.startsWith('http') && (
            <span 
              className={clsx(
                'hidden flex-shrink-0 flex items-center justify-center rounded-full bg-gray-100',
                tool.category === 'Live Prototypes' 
                  ? 'text-6xl w-32 h-32' 
                  : 'text-2xl w-8 h-8'
              )} 
              role="img" 
              aria-label="Tool icon fallback"
            >
              🔧
            </span>
          )}
          <div>
            <h4>
              {tool.name}
            </h4>
          </div>
        </div>
        
        <Button
          variant="icon"
          onClick={handleFavoriteClick}
          aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          className={clsx(
            'flex-shrink-0',
            tool.category === 'Live Prototypes' 
              ? 'absolute top-4 right-4' 
              : ''
          )}
        >
          <span className={clsx('text-lg', isFavorited ? 'text-brand-yellow' : 'text-square-gray')}>
            {isFavorited ? '★' : '☆'}
          </span>
        </Button>
      </div>

      {/* Description */}
      <p>
        {tool.description}
      </p>

      {/* Tech stack tags */}
      <div className="flex flex-wrap gap-xs mb-lg">
        {tool.techStack.map((tech) => (
          <span
            key={tech}
            className="bg-square-gray-lighter text-square-gray-dark px-sm py-xs rounded-sm text-xs font-normal"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Category badge */}
      <div className="mb-lg">
        <span className="bg-brand-blue-light text-brand-blue px-sm py-xs rounded-sm text-xs font-medium uppercase tracking-wide">
          {tool.category}
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex gap-sm">
        {tool.links.primary && (
          <Button 
            variant="primary" 
            onClick={handlePrimaryAction}
            className="text-xs"
          >
            Use it now
          </Button>
        )}
        <Button 
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
          className="text-xs"
        >
          Learn more
        </Button>
      </div>

      {/* Metadata */}
      {tool.metadata && (
        <div className="mt-lg pt-lg border-t border-square-gray-light">
          <div className="flex justify-between items-center text-xs text-square-gray">
            <span>Team: {tool.metadata.team}</span>
            <span>v{tool.metadata.version}</span>
          </div>
        </div>
      )}
    </div>
  );
} 