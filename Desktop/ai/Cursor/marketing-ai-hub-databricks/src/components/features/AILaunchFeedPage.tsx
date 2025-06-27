export default function AILaunchFeedPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-xl">
        <h1 className="text-3xl font-semibold text-text-dark mb-md">AI Launch Feed</h1>
        <p className="text-lg text-square-gray-dark">
          Stay informed about the latest AI tool launches, feature updates, and product announcements across the industry.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-xl">
        <div className="bg-square-white p-md rounded-lg border border-square-gray-light text-center">
          <div className="text-2xl font-bold text-brand-blue mb-xs">5</div>
          <div className="text-sm text-square-gray-dark">Beta Programs</div>
        </div>
        <div className="bg-square-white p-md rounded-lg border border-square-gray-light text-center">
          <div className="text-2xl font-bold text-brand-blue mb-xs">23</div>
          <div className="text-sm text-square-gray-dark">Upcoming Releases</div>
        </div>
      </div>

      {/* Launch Feed */}
      <div className="space-y-lg">
        {/* Featured Launch */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-lg rounded-lg border border-green-200">
          <div className="flex items-start gap-md">
            <div className="bg-green-500 text-white p-sm rounded-sm">
              <span className="text-lg">🚀</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-sm mb-sm">
                <span className="bg-green-500 text-white px-sm py-xs rounded-sm text-xs font-medium">Major Launch</span>
                <span className="text-sm text-square-gray-dark">Today</span>
              </div>
              <h3 className="text-xl font-semibold text-text-dark mb-sm">
                OpenAI Announces GPT-4 Turbo with 128K Context Window
              </h3>
              <p className="text-square-gray-dark mb-md">
                Revolutionary update enables processing of extremely long documents and conversations, 
                opening new possibilities for comprehensive content analysis and generation workflows.
              </p>
              <div className="flex items-center gap-md">
                <button className="bg-green-500 text-white px-md py-sm rounded-sm hover:bg-green-600 transition-colors">
                  Learn More
                </button>
                <span className="text-sm text-square-gray-dark">Available now via API</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Launches */}
        <div className="space-y-md">
          <div className="bg-square-white p-lg rounded-lg border border-square-gray-light hover:shadow-md transition-shadow">
            <div className="flex items-start gap-md">
              <div className="bg-blue-100 p-sm rounded-sm">
                <span className="text-blue-600">✨</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-sm mb-sm">
                  <span className="bg-blue-100 text-blue-800 px-sm py-xs rounded-sm text-xs font-medium">Feature Update</span>
                  <span className="text-sm text-square-gray-dark">Anthropic • 2 days ago</span>
                </div>
                <h4 className="text-lg font-semibold text-text-dark mb-sm">
                  Claude 2.1: Enhanced Accuracy and 200K Token Context
                </h4>
                <p className="text-square-gray-dark mb-md">
                  Significant improvements in factual accuracy and reasoning capabilities, 
                  with doubled context window for handling larger documents and complex conversations.
                </p>
                <div className="flex items-center gap-md text-sm">
                  <span className="text-brand-blue">📊 Performance Benchmarks</span>
                  <span className="text-square-gray-dark">• Available in Console</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-square-white p-lg rounded-lg border border-square-gray-light hover:shadow-md transition-shadow">
            <div className="flex items-start gap-md">
              <div className="bg-purple-100 p-sm rounded-sm">
                <span className="text-purple-600">🎨</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-sm mb-sm">
                  <span className="bg-purple-100 text-purple-800 px-sm py-xs rounded-sm text-xs font-medium">New Tool</span>
                  <span className="text-sm text-square-gray-dark">Adobe • 3 days ago</span>
                </div>
                <h4 className="text-lg font-semibold text-text-dark mb-sm">
                  Adobe Firefly 2: Advanced Generative AI for Creative Workflows
                </h4>
                <p className="text-square-gray-dark mb-md">
                  Next-generation image and vector generation with improved quality, 
                  new text effects, and seamless Creative Cloud integration for marketing teams.
                </p>
                <div className="flex items-center gap-md text-sm">
                  <span className="text-brand-blue">🎯 Marketing Focus</span>
                  <span className="text-square-gray-dark">• Beta Available</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-square-white p-lg rounded-lg border border-square-gray-light hover:shadow-md transition-shadow">
            <div className="flex items-start gap-md">
              <div className="bg-orange-100 p-sm rounded-sm">
                <span className="text-orange-600">🔧</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-sm mb-sm">
                  <span className="bg-orange-100 text-orange-800 px-sm py-xs rounded-sm text-xs font-medium">Platform Update</span>
                  <span className="text-sm text-square-gray-dark">Google • 1 week ago</span>
                </div>
                <h4 className="text-lg font-semibold text-text-dark mb-sm">
                  Bard Integration with Google Ads: AI-Powered Campaign Creation
                </h4>
                <p className="text-square-gray-dark mb-md">
                  Direct integration allowing marketers to generate ad copy, headlines, and campaign strategies 
                  using Bard's conversational AI capabilities within Google Ads interface.
                </p>
                <div className="flex items-center gap-md text-sm">
                  <span className="text-brand-blue">🎯 Direct Integration</span>
                  <span className="text-square-gray-dark">• Rolling out globally</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-square-white p-lg rounded-lg border border-square-gray-light hover:shadow-md transition-shadow">
            <div className="flex items-start gap-md">
              <div className="bg-yellow-100 p-sm rounded-sm">
                <span className="text-yellow-600">⚡</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-sm mb-sm">
                  <span className="bg-yellow-100 text-yellow-800 px-sm py-xs rounded-sm text-xs font-medium">API Launch</span>
                  <span className="text-sm text-square-gray-dark">HubSpot • 1 week ago</span>
                </div>
                <h4 className="text-lg font-semibold text-text-dark mb-sm">
                  ChatSpot API: Conversational CRM and Marketing Automation
                </h4>
                <p className="text-square-gray-dark mb-md">
                  New API enables integration of conversational AI for customer data management, 
                  lead qualification, and automated marketing workflows.
                </p>
                <div className="flex items-center gap-md text-sm">
                  <span className="text-brand-blue">🔗 API Documentation</span>
                  <span className="text-square-gray-dark">• Developer Preview</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Launches */}
        <div className="mt-xl">
          <h2 className="text-2xl font-semibold text-text-dark mb-lg">Coming Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="bg-square-white p-md rounded-lg border border-square-gray-light border-dashed">
              <div className="flex items-center gap-sm mb-sm">
                <span className="bg-square-gray-light text-square-gray-dark px-sm py-xs rounded-sm text-xs font-medium">Q1 2024</span>
                <span className="text-sm text-square-gray-dark">Microsoft</span>
              </div>
              <h4 className="font-semibold text-text-dark mb-sm">Copilot for Marketing</h4>
              <p className="text-sm text-square-gray-dark">
                Integrated AI assistant for Microsoft Marketing Suite with campaign optimization and content generation.
              </p>
            </div>

            <div className="bg-square-white p-md rounded-lg border border-square-gray-light border-dashed">
              <div className="flex items-center gap-sm mb-sm">
                <span className="bg-square-gray-light text-square-gray-dark px-sm py-xs rounded-sm text-xs font-medium">Q1 2024</span>
                <span className="text-sm text-square-gray-dark">Salesforce</span>
              </div>
              <h4 className="font-semibold text-text-dark mb-sm">Einstein GPT 2.0</h4>
              <p className="text-sm text-square-gray-dark">
                Next-generation customer relationship AI with enhanced personalization and predictive capabilities.
              </p>
            </div>

            <div className="bg-square-white p-md rounded-lg border border-square-gray-light border-dashed">
              <div className="flex items-center gap-sm mb-sm">
                <span className="bg-square-gray-light text-square-gray-dark px-sm py-xs rounded-sm text-xs font-medium">Q2 2024</span>
                <span className="text-sm text-square-gray-dark">Meta</span>
              </div>
              <h4 className="font-semibold text-text-dark mb-sm">AI Creative Studio</h4>
              <p className="text-sm text-square-gray-dark">
                Advanced creative generation platform for Facebook and Instagram advertising campaigns.
              </p>
            </div>

            <div className="bg-square-white p-md rounded-lg border border-square-gray-light border-dashed">
              <div className="flex items-center gap-sm mb-sm">
                <span className="bg-square-gray-light text-square-gray-dark px-sm py-xs rounded-sm text-xs font-medium">TBD</span>
                <span className="text-sm text-square-gray-dark">OpenAI</span>
              </div>
              <h4 className="font-semibold text-text-dark mb-sm">GPT Store Marketplace</h4>
              <p className="text-sm text-square-gray-dark">
                Custom GPT sharing platform with specialized marketing and business-focused AI assistants.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 