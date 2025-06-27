export default function AIResearchFeedPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">AI Research Feed</h1>
        <p className="text-lg text-gray-600">
          Internal knowledge and research insights from the Marketing AI team as we explore new ideas, 
          concepts, and developments in artificial intelligence for marketing applications.
        </p>
      </div>

      {/* Coming Soon Content */}
      <div className="space-y-6">
        {/* Featured Coming Soon Card */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100/50 p-8 rounded-lg border border-blue-200">
          <div className="text-center">
            <div className="bg-blue-600 text-white p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <span className="text-2xl">🔬</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Research Feed Coming Soon
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              We're building an internal knowledge feed where our Marketing AI team will share research insights, 
              experiment results, and thought leadership as we explore the latest developments in AI for marketing.
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>Research Papers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                <span>Experiment Results</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                <span>Industry Insights</span>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-2 rounded">
                <span className="text-gray-400">📊</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-yellow-50 text-yellow-600">
                    Marketing AI
                  </span>
                  <span className="text-sm text-gray-400">Coming Soon</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-400 mb-3">
                  Research insights will appear here
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  Our team's latest findings on AI applications in marketing, performance metrics, and best practices.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-2 rounded">
                <span className="text-gray-400">🛡️</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-red-50 text-red-600">
                    Ethics & Safety
                  </span>
                  <span className="text-sm text-gray-400">Coming Soon</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-400 mb-3">
                  Ethical AI research and guidelines
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  Insights on responsible AI implementation, bias detection, and ethical considerations in marketing AI.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-2 rounded">
                <span className="text-gray-400">🤖</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-600">
                    General AI News
                  </span>
                  <span className="text-sm text-gray-400">Coming Soon</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-400 mb-3">
                  Industry developments and trends
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  Curated insights on AI industry developments relevant to marketing teams and business applications.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-2 rounded">
                <span className="text-gray-400">⚡</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-green-50 text-green-600">
                    Experiments
                  </span>
                  <span className="text-sm text-gray-400">Coming Soon</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-400 mb-3">
                  Live experiment results
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  Real-time updates on our AI experiments, A/B tests, and performance optimizations in marketing campaigns.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 text-center">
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