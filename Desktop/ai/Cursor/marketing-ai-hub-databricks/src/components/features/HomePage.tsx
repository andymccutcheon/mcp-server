import { Tool } from '../../types';
import ToolCard from '../cards/ToolCard';
import FeaturedContent from './FeaturedContent';
import AILaunchFeedSidebar from '../common/AILaunchFeedSidebar';
import { useNavigate } from 'react-router-dom';

interface HomePageProps {
  tools: Tool[];
  favorites: string[];
  onFavoriteToggle: (toolId: string) => void;
  onCategorySelect: (category: string) => void;
}

export default function HomePage({
  tools,
  favorites,
  onFavoriteToggle,
  onCategorySelect
}: HomePageProps) {
  const navigate = useNavigate();
  
  // Get top tools (Live Prototypes for now)
  const topTools = tools.filter(tool => tool.category === 'Live Prototypes').slice(0, 3);

  const handleArticleClick = (articleId: string) => {
    navigate(`/article/${articleId}`);
  };

  const categoryLinks = [
    {
      key: 'Live Prototypes',
      icon: '🧪',
      title: 'Prototypes & MVPs',
      description: 'Experimental tools and early-stage solutions'
    },
    {
      key: 'Internal Infrastructure',
      icon: '⚙️',
      title: 'Infrastructure',
      description: 'Backend systems powering our AI ecosystem'
    },
    {
      key: 'Production Apps',
      icon: '🚀',
      title: 'Production Apps',
      description: 'Fully deployed tools ready for use'
    },
    {
      key: 'AIDA-Supported Apps',
      icon: '🌐',
      title: 'AIDA-Supported',
      description: 'Cross-organizational initiatives'
    },
    {
      key: 'Education',
      icon: '📚',
      title: 'Education',
      description: 'Training and certification programs'
    },
    {
      key: 'AI Research Feed',
      icon: '🔬',
      title: 'Research Feed',
      description: 'Latest AI developments and insights'
    }
  ];

  return (
    <div className="flex flex-col xl:flex-row gap-8">
      {/* Main Content Area - Scaled Down */}
      <div className="flex-1 min-w-0 space-y-8">
        {/* Featured Content Section */}
        <FeaturedContent onArticleClick={handleArticleClick} />

        {/* Highlighted Sections */}
        <div className="grid gap-8">
          {/* Top Tools This Week */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              🔥 Top Tools This Week
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {topTools.map((tool) => (
                <div key={tool.id} className="relative">
                  <ToolCard
                    tool={tool}
                    isFavorited={favorites.includes(tool.id)}
                    onFavoriteToggle={onFavoriteToggle}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommends */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              🤖 AI Recommends
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-gradient-to-br from-red-50 to-pink-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">💡</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Based on your recent activity</h4>
                    <p className="text-gray-600 text-sm mb-4">
                      Try the AudiencePond for advanced customer segmentation
                    </p>
                    <button className="text-red-600 hover:text-red-700 font-medium text-sm">
                      Explore Tool →
                    </button>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">📈</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Trending in your department</h4>
                    <p className="text-gray-600 text-sm mb-4">
                      Picasso is seeing increased adoption for content generation
                    </p>
                    <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Explore by Category</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {categoryLinks.map((category) => (
                <button
                  key={category.key}
                  onClick={() => onCategorySelect(category.key)}
                  className="bg-white border border-gray-200 rounded-lg p-6 text-left hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group"
                >
                  <div className="text-3xl mb-4">{category.icon}</div>
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
                    {category.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
              <div>
                <div className="text-2xl font-bold">{tools.length}</div>
                <div className="text-sm opacity-90">Total Tools</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {tools.filter(t => t.category === 'Live Prototypes').length}
                </div>
                <div className="text-sm opacity-90">Live Prototypes</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {tools.filter(t => t.category === 'Production Apps').length}
                </div>
                <div className="text-sm opacity-90">Production Apps</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{favorites.length}</div>
                <div className="text-sm opacity-90">Your Favorites</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - AI Launch Feed */}
      <div className="xl:flex-shrink-0 xl:w-80 2xl:w-96">
        <AILaunchFeedSidebar />
      </div>
    </div>
  );
} 