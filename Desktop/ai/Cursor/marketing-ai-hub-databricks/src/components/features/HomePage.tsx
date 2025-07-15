import { Tool } from '../../types';
import HomePageToolCard from '../cards/HomePageToolCard';
import FeaturedContent from './FeaturedContent';
import AILaunchFeedSidebar from '../common/AILaunchFeedSidebar';
import { useNavigate } from 'react-router-dom';
import articlesData from '../../data/content/articles.json';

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
  
  // Get top tools (Live Prototypes for now) - Show maximum 4 items
  const topTools = tools.filter(tool => tool.category === 'Live Prototypes').slice(0, 4);

  // Calculate dynamic stats
  const totalProductsLaunched = tools.length;
  const totalArticlesPublished = articlesData.articles.length;
  
  // Count unique contributing authors
  const uniqueAuthors = new Set();
  articlesData.articles.forEach(article => {
    if (article.author.contributors) {
      article.author.contributors.forEach(contributor => {
        uniqueAuthors.add(contributor);
      });
    }
  });
  const totalContributingAuthors = uniqueAuthors.size;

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
    <div className="flex flex-col xl:flex-row gap-12">
      {/* Main Content Area - Properly Spaced */}
      <div className="flex-1 min-w-0 space-y-12">
        {/* Featured Content Section */}
        <FeaturedContent onArticleClick={handleArticleClick} />

        {/* Highlighted Sections */}
        <div className="grid gap-16">
          {/* Top Tools This Week */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
              🔥 Top Tools This Week
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-10 lg:gap-12">
              {topTools.map((tool) => (
                <HomePageToolCard key={tool.id} tool={tool} />
              ))}
            </div>
            
            {/* View All Button */}
            <div className="flex justify-center mt-8">
              <button
                onClick={() => navigate('/tools')}
                className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white px-8 py-4 rounded-lg font-medium hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all duration-200 shadow-sm hover:shadow-md min-w-64"
              >
                View all apps & products
              </button>
            </div>
          </div>

          {/* 🤖 AI Recommends Section 
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">🤖</span>
              <h2 className="text-2xl font-semibold text-gray-900">AI Recommends</h2>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-8">
              <div className="grid gap-8 md:grid-cols-2">
                {/* Recommended Tools - You can customize these
                <div className="bg-white rounded-lg p-8 shadow-sm border border-blue-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">AI</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 text-xl">For ideation and visualization</h3>
                  </div>
                  <p className="text-gray-600 text-md mb-4 leading-relaxed">Check out Kakuna, a metaprompting assistant that helps transform your plain-English image concepts into structured, engine-ready prompts for consistent visual generation.</p>
                  <div className="text-blue-600 font-medium text-md">Learn more →</div>
                </div>
                
                <div className="bg-white rounded-lg p-8 shadow-sm border border-blue-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-lg">🎯</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 text-xl">For Audience Research</h3>
                  </div>
                  <p className="text-gray-600 text-md mb-4 leading-relaxed">Perfect for your current projects:</p>
                  <div className="text-green-600 font-medium text-md">AudiencePond → Metapod</div>
                </div>
              </div>
            </div>
          </section>
          */}
          {/* Explore by Category Section */}
          {/* <section className="mb-16">
            <h2 className="text-2xl font-semibold text-gray-900 mb-8">Explore by Category</h2>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categoryLinks.slice(1).map((category) => (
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
          </section> */}

          {/* Quick Stats Bar */}
          <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-black border-t border-gray-700 rounded-lg px-6 sm:px-8 lg:px-12 xl:px-16 py-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-400">{totalProductsLaunched}</div>
                  <div className="text-sm text-gray-300 mt-1">Products Launched</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400">{totalArticlesPublished}</div>
                  <div className="text-sm text-gray-300 mt-1">Articles Published</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400">{totalContributingAuthors}</div>
                  <div className="text-sm text-gray-300 mt-1">Contributing Authors</div>
                </div>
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