import { useNavigate } from 'react-router-dom';
import aiLaunchFeedData from '../../data/content/aiLaunchFeed.json';

export default function AILaunchFeedSidebar() {
  const navigate = useNavigate();
  const { launches, stats } = aiLaunchFeedData;

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'new': return '🚀';
      case 'updated': return '✨';
      case 'beta': return '⚡';
      default: return '📢';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'new': return 'bg-green-100 text-green-700';
      case 'updated': return 'bg-blue-100 text-blue-700';
      case 'beta': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm h-fit xl:sticky xl:top-6">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
            🚀 AI Launch Feed
          </h2>
          <button 
            onClick={() => navigate('/ai-launch-feed')}
            className="text-blue-600 hover:text-blue-700 text-xs sm:text-sm font-medium whitespace-nowrap"
          >
            View all →
          </button>
        </div>
        <p className="text-xs sm:text-sm text-gray-600">
          Latest AI tool launches and updates
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.slice(0, 2).map((stat, index) => (
          <div key={index} className="bg-blue-50 p-3 rounded-lg text-center">
            <div className="text-lg font-bold text-blue-600">{stat.value}</div>
            <div className="text-xs text-gray-600 leading-tight">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Launches */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Launches</h3>
        {launches.slice(0, 4).map((launch, index) => (
          <div 
            key={index}
            className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all duration-200 cursor-pointer"
            onClick={() => navigate('/ai-launch-feed')}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm">{getStatusIcon(launch.status)}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(launch.status)}`}>
                  {launch.status}
                </span>
              </div>
              <span className="text-xs text-gray-500">{launch.date}</span>
            </div>

            {/* Company */}
            <div className="text-xs font-medium text-blue-600 mb-2">{launch.company}</div>

            {/* Title */}
            <h4 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 leading-tight">
              {launch.title}
            </h4>

            {/* Description */}
            <p className="text-xs text-gray-600 mb-3 line-clamp-3 leading-relaxed">
              {launch.description}
            </p>

            {/* Tags */}
            {launch.tags && launch.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {launch.tags.slice(0, 2).map((tag, tagIndex) => (
                  <span 
                    key={tagIndex}
                    className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
                {launch.tags.length > 2 && (
                  <span className="text-xs text-gray-400 px-2 py-1">
                    +{launch.tags.length - 2}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* View More */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <button 
          onClick={() => navigate('/ai-launch-feed')}
          className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
        >
          View Full Launch Feed
        </button>
      </div>
    </div>
  );
} 