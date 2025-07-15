import { useNavigate } from 'react-router-dom';

interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  icon?: string;  // Changed from 'image' to 'icon' to match JSON
  status?: string;
}

interface HomePageToolCardProps {
  tool: Tool;
}

export default function HomePageToolCard({ tool }: HomePageToolCardProps) {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate(`/product/${tool.id}`);
  };

  return (
    <div 
      className="relative bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition-all duration-200 min-h-[280px] overflow-hidden"
      style={{
        backgroundImage: tool.icon ? `url(${tool.icon})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay for text readability */}
      {tool.icon && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 rounded-lg"></div>
      )}
      
      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col justify-end">
        {/* Tool Title */}
        <h4 className={`text-lg font-semibold mb-3 ${tool.icon ? 'text-white' : 'text-gray-900'}`}>
          {tool.name}
        </h4>
        
        {/* Tool Description */}
        <p className={`text-sm leading-relaxed mb-4 line-clamp-3 ${tool.icon ? 'text-white/90' : 'text-gray-600'}`}>
          {tool.description}
        </p>
        
        {/* Learn More Link */}
        <button
          onClick={handleLearnMore}
          className={`font-medium text-sm transition-colors duration-200 text-left ${
            tool.icon 
              ? 'text-white hover:text-blue-200' 
              : 'text-blue-600 hover:text-blue-700'
          }`}
        >
          Learn more →
        </button>
      </div>
    </div>
  );
} 