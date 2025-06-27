export default function EducationPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">Education & Training</h1>
        <p className="text-lg text-gray-600">
          Build your AI expertise with curated learning resources, training materials, and best practices for marketing teams.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
          <div className="text-2xl mb-4">🎓</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Fundamentals</h3>
          <p className="text-gray-600 mb-4">Learn the basics of AI and machine learning for marketing applications.</p>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Start Learning →
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
          <div className="text-2xl mb-4">📚</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Tool Documentation</h3>
          <p className="text-gray-600 mb-4">Comprehensive guides and tutorials for each AI tool in our platform.</p>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Browse Docs →
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
          <div className="text-2xl mb-4">🎯</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Best Practices</h3>
          <p className="text-gray-600 mb-4">Proven strategies and guidelines for effective AI-powered marketing.</p>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            View Guide →
          </button>
        </div>
      </div>

      {/* Learning Paths */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Learning Paths</h2>
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-medium">Beginner</span>
                  <h3 className="text-lg font-semibold text-gray-900">Getting Started with AI Marketing</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  A comprehensive introduction to AI tools and techniques for marketing professionals.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>📊 5 modules</span>
                  <span>⏱️ 2-3 hours</span>
                  <span>✨ 47 completions</span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                Start Path
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-yellow-50 text-yellow-600 px-2 py-1 rounded text-xs font-medium">Intermediate</span>
                  <h3 className="text-lg font-semibold text-gray-900">Advanced Campaign Optimization</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Master advanced AI techniques for campaign performance optimization and audience targeting.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>📊 8 modules</span>
                  <span>⏱️ 4-5 hours</span>
                  <span>✨ 23 completions</span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                Start Path
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Resources */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded">
                <span className="text-blue-600">📄</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">AI Ethics in Marketing Guide</h4>
                <p className="text-sm text-gray-600 mb-2">Updated guidelines for responsible AI use in marketing campaigns.</p>
                <span className="text-xs text-gray-500">Added 2 days ago</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded">
                <span className="text-blue-600">🎥</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">SallyGPT Advanced Features</h4>
                <p className="text-sm text-gray-600 mb-2">Video tutorial covering the latest SallyGPT capabilities and use cases.</p>
                <span className="text-xs text-gray-500">Added 1 week ago</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded">
                <span className="text-blue-600">📋</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">Prompt Engineering Checklist</h4>
                <p className="text-sm text-gray-600 mb-2">Essential checklist for writing effective AI prompts and queries.</p>
                <span className="text-xs text-gray-500">Added 2 weeks ago</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded">
                <span className="text-blue-600">🔗</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">API Integration Examples</h4>
                <p className="text-sm text-gray-600 mb-2">Code examples and templates for integrating AI tools with existing workflows.</p>
                <span className="text-xs text-gray-500">Added 3 weeks ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 