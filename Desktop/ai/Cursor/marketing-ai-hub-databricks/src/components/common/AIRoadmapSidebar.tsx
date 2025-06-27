import aiRoadmapData from '../../data/content/aiRoadmap.json';

export default function AIRoadmapSidebar() {
  const { roadmapQuarters, communityRequests } = aiRoadmapData;

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return '✅';
      case 'planned': return '🎯';
      case 'future': return '🔮';
      default: return '📋';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'planned': return 'bg-yellow-100 text-yellow-700';
      case 'future': return 'bg-gray-100 text-gray-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  // Get current quarter for display
  const currentQuarter = roadmapQuarters.find(q => q.status === 'Planned') || roadmapQuarters[0];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm h-fit xl:sticky xl:top-6">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
            🗺️ AI Roadmap
          </h2>
          <span className="text-gray-500 text-xs sm:text-sm font-medium whitespace-nowrap">
            Full roadmap below ↓
          </span>
        </div>
        <p className="text-xs sm:text-sm text-gray-600">
          Our development timeline and upcoming features
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <div className="text-lg font-bold text-green-600">
            {roadmapQuarters.filter(q => q.status === 'Completed').length}
          </div>
          <div className="text-xs text-gray-600 leading-tight">Completed</div>
        </div>
        <div className="bg-yellow-50 p-3 rounded-lg text-center">
          <div className="text-lg font-bold text-yellow-600">
            {roadmapQuarters.reduce((acc, q) => acc + q.projects.length, 0)}
          </div>
          <div className="text-xs text-gray-600 leading-tight">Total Projects</div>
        </div>
      </div>

      {/* Current Quarter */}
      {currentQuarter && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Current Focus</h3>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm">{getStatusIcon(currentQuarter.status)}</span>
                <span className="text-sm font-semibold text-gray-900">{currentQuarter.quarter}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(currentQuarter.status)}`}>
                {currentQuarter.status}
              </span>
            </div>
            
            <div className="space-y-3">
              {currentQuarter.projects.slice(0, 2).map((project, index) => (
                <div key={index} className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-sm">{project.icon}</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">{project.title}</h4>
                      <p className="text-xs text-gray-600 line-clamp-2">{project.description}</p>
                      {project.progress > 0 && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-blue-500 h-1.5 rounded-full" 
                              style={{width: `${project.progress}%`}}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">{project.progress}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Community Requests */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Community Requests</h3>
        <div className="space-y-3">
          {communityRequests.slice(0, 3).map((request, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-3 hover:border-blue-300 hover:shadow-sm transition-all duration-200">
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-medium">
                  {request.votes} votes
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">{request.title}</h4>
                  <p className="text-xs text-gray-600 line-clamp-2">{request.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View More */}
      <div className="pt-4 border-t border-gray-200">
        <div className="text-center text-gray-500 py-2 px-4 text-sm">
          Full roadmap details available below
        </div>
      </div>
    </div>
  );
} 