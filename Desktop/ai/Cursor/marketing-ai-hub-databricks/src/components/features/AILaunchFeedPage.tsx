import aiLaunchFeedData from '../../data/content/aiLaunchFeed.json';
import { Link } from 'react-router-dom';

export default function AILaunchFeedPage() {
  const { pageHeader, featuredLaunch, launches, upcomingReleases } = aiLaunchFeedData;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-xl">
        <h1 className="text-3xl font-semibold text-text-dark mb-md">{pageHeader.title}</h1>
        <p className="text-lg text-square-gray-dark">
          {pageHeader.description}
        </p>
      </div>

      {/* Launch Feed */}
      <div className="space-y-lg">

        {/* Recent Launches */}
        <div className="space-y-md">
          {launches.map((launch, index) => (
            <div key={index} className="bg-square-white p-lg rounded-lg border border-square-gray-light hover:shadow-md transition-shadow">
              <div className="flex items-start gap-md">
                <div className={`p-sm rounded-sm`}>
                  {launch.icon.startsWith('http') ? (
                    <img 
                      src={launch.icon} 
                      alt={`${launch.title} icon`}
                      className="w-12 h-12 object-contain rounded-full"
                    />
                  ) : (
                    <span className={launch.iconColor}>{launch.icon}</span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-sm mb-sm">
                    <span className={`${launch.statusColor} px-sm py-xs rounded-sm text-xs font-medium`}>
                      {launch.status}
                    </span>
                    <span className="text-sm text-square-gray-dark">{launch.company} • {launch.date}</span>
                  </div>
                  <h4 className="text-lg font-semibold text-text-dark mb-sm">
                    {launch.title}
                  </h4>
                  <p className="text-square-gray-dark mb-md">
                    {launch.description}
                  </p>
                  {launch.additionalInfo && (
                    <div className="flex items-center gap-md text-sm">
                      <Link 
                        to={launch.link} 
                        className="text-brand-blue hover:text-brand-blue-dark font-medium"
                      >
                        Learn more →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Launches */}
        {false && (
          <div className="mt-xl">
            <h2 className="text-2xl font-semibold text-text-dark mb-lg">Coming Soon</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {upcomingReleases.map((release, index) => (
                <div key={index} className="bg-square-white p-md rounded-lg border border-square-gray-light border-dashed">
                  <div className="flex items-center gap-sm mb-sm">
                    <span className="bg-square-gray-light text-square-gray-dark px-sm py-xs rounded-sm text-xs font-medium">
                      {release.quarter}
                    </span>
                    <span className="text-sm text-square-gray-dark">{release.company}</span>
                  </div>
                  <h4 className="font-semibold text-text-dark mb-sm">{release.title}</h4>
                  <p className="text-sm text-square-gray-dark">
                    {release.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 