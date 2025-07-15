import { useState } from 'react';
import aiResearchFeedData from '../../data/content/aiResearchFeed.json';

export default function AIResearchFeedPage() {
  const { pageHeader, filterTags, featuredResearch, recentArticles } = aiResearchFeedData;
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter articles based on selected tag
  const filteredRecentArticles = activeFilter === 'All' 
    ? recentArticles 
    : recentArticles.filter(article => article.tags.includes(activeFilter));

  const filteredFeaturedResearch = activeFilter === 'All'
    ? featuredResearch
    : featuredResearch.filter(research => research.tags.includes(activeFilter));

  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">{pageHeader.title}</h1>
        <p className="text-lg text-gray-600">
          {pageHeader.description}
        </p>
      </div>

      {/* Filter Tags */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {filterTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === tag
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {/* Featured Research */}
        {filteredFeaturedResearch.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Featured Research</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFeaturedResearch.map((research, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-600 text-white p-3 rounded-lg flex-shrink-0">
                      <span className="text-xl">{research.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-blue-600 font-medium">{research.company}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-500">{research.date}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        {research.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {research.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {research.tags.slice(0, 2).map((tag, tagIndex) => (
                            <span key={tagIndex} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span>{research.readTime}</span>
                          {research.hasTools && <span className="text-green-600">🔧 Tools Available</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Articles */}
        {filteredRecentArticles.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Research</h2>
            <div className="space-y-4">
              {filteredRecentArticles.map((article, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-sm hover:border-gray-300 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-100 p-2 rounded-lg flex-shrink-0">
                      <span className="text-lg">{article.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-gray-600 font-medium">{article.company}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-500">{article.date}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-500">{article.readTime}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-3 leading-relaxed">
                        {article.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {article.tags.map((tag, tagIndex) => (
                          <span key={tagIndex} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results Message */}
        {filteredFeaturedResearch.length === 0 && filteredRecentArticles.length === 0 && activeFilter !== 'All' && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No research found</h3>
            <p className="text-gray-600">No research articles match the selected filter: <strong>{activeFilter}</strong></p>
            <button 
              onClick={() => setActiveFilter('All')}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              View all research →
            </button>
          </div>
        )}

        {/* Contact Section */}
        <div className="bg-gray-50 p-6 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Want to contribute to our research feed?
          </h3>
          <p className="text-gray-600 mb-4">
            If you have insights, research, or ideas you'd like to share with the team, reach out to us.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="text-blue-600 font-medium">#ai-marketing-hub</span>
            <span className="text-gray-400">•</span>
            <span className="text-blue-600 font-medium">ai-marketing-support@squareup.com</span>
          </div>
        </div>
      </div>
    </div>
  );
} 