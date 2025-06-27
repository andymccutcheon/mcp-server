export default function AIRoadmapPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-xl">
        <h1 className="text-3xl font-semibold text-text-dark mb-md">AI Development Roadmap</h1>
        <p className="text-lg text-square-gray-dark">
          Our strategic roadmap for AI initiatives, upcoming features, and development priorities for marketing tools and platforms.
        </p>
      </div>

      {/* Timeline Navigation */}
      <div className="flex flex-wrap gap-sm mb-xl">
        <button className="bg-brand-blue text-white px-md py-sm rounded-sm text-sm font-medium">
          2024 Q1
        </button>
        <button className="bg-square-white text-square-gray-dark px-md py-sm rounded-sm text-sm border border-square-gray-light hover:bg-square-gray-lighter">
          2024 Q2
        </button>
        <button className="bg-square-white text-square-gray-dark px-md py-sm rounded-sm text-sm border border-square-gray-light hover:bg-square-gray-lighter">
          2024 Q3
        </button>
        <button className="bg-square-white text-square-gray-dark px-md py-sm rounded-sm text-sm border border-square-gray-light hover:bg-square-gray-lighter">
          2024 Q4
        </button>
        <button className="bg-square-white text-square-gray-dark px-md py-sm rounded-sm text-sm border border-square-gray-light hover:bg-square-gray-lighter">
          Beyond 2024
        </button>
      </div>

      {/* Roadmap Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-square-gray-light"></div>

        <div className="space-y-xl">
          {/* Q1 2024 */}
          <div className="relative">
            <div className="absolute left-6 w-4 h-4 bg-brand-blue rounded-full border-4 border-square-white"></div>
            <div className="ml-16">
              <div className="flex items-center gap-sm mb-md">
                <h2 className="text-xl font-semibold text-text-dark">Q1 2024</h2>
                <span className="bg-green-100 text-green-800 px-sm py-xs rounded-sm text-xs font-medium">In Progress</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light">
                  <div className="flex items-start gap-md">
                    <div className="bg-brand-blue-light p-sm rounded-sm">
                      <span className="text-brand-blue">🤖</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">SallyGPT 2.0</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        Enhanced conversational AI with improved context understanding and domain-specific marketing knowledge.
                      </p>
                      <div className="flex items-center gap-sm">
                        <div className="flex-1 bg-square-gray-lighter rounded-full h-2">
                          <div className="bg-brand-blue h-2 rounded-full" style={{width: '75%'}}></div>
                        </div>
                        <span className="text-xs text-square-gray-dark">75%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light">
                  <div className="flex items-start gap-md">
                    <div className="bg-brand-blue-light p-sm rounded-sm">
                      <span className="text-brand-blue">📊</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">Analytics Dashboard</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        Unified dashboard for tracking AI tool usage, performance metrics, and ROI across marketing campaigns.
                      </p>
                      <div className="flex items-center gap-sm">
                        <div className="flex-1 bg-square-gray-lighter rounded-full h-2">
                          <div className="bg-brand-blue h-2 rounded-full" style={{width: '60%'}}></div>
                        </div>
                        <span className="text-xs text-square-gray-dark">60%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light">
                  <div className="flex items-start gap-md">
                    <div className="bg-brand-blue-light p-sm rounded-sm">
                      <span className="text-brand-blue">🔗</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">API Gateway</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        Centralized API management for secure access to all AI tools with rate limiting and authentication.
                      </p>
                      <div className="flex items-center gap-sm">
                        <div className="flex-1 bg-square-gray-lighter rounded-full h-2">
                          <div className="bg-brand-blue h-2 rounded-full" style={{width: '90%'}}></div>
                        </div>
                        <span className="text-xs text-square-gray-dark">90%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light">
                  <div className="flex items-start gap-md">
                    <div className="bg-brand-blue-light p-sm rounded-sm">
                      <span className="text-brand-blue">🎨</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">Creative Studio</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        AI-powered creative asset generation with brand guidelines enforcement and approval workflows.
                      </p>
                      <div className="flex items-center gap-sm">
                        <div className="flex-1 bg-square-gray-lighter rounded-full h-2">
                          <div className="bg-brand-blue h-2 rounded-full" style={{width: '45%'}}></div>
                        </div>
                        <span className="text-xs text-square-gray-dark">45%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Q2 2024 */}
          <div className="relative">
            <div className="absolute left-6 w-4 h-4 bg-brand-yellow rounded-full border-4 border-square-white"></div>
            <div className="ml-16">
              <div className="flex items-center gap-sm mb-md">
                <h2 className="text-xl font-semibold text-text-dark">Q2 2024</h2>
                <span className="bg-yellow-100 text-yellow-800 px-sm py-xs rounded-sm text-xs font-medium">Planned</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light opacity-75">
                  <div className="flex items-start gap-md">
                    <div className="bg-square-gray-lighter p-sm rounded-sm">
                      <span className="text-square-gray-dark">🎯</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">Advanced Personalization Engine</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        Machine learning-powered personalization for email campaigns, ad targeting, and content recommendations.
                      </p>
                      <span className="text-xs text-square-gray-dark">Discovery phase</span>
                    </div>
                  </div>
                </div>

                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light opacity-75">
                  <div className="flex items-start gap-md">
                    <div className="bg-square-gray-lighter p-sm rounded-sm">
                      <span className="text-square-gray-dark">🔍</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">Intelligent Content Audit</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        Automated content analysis for brand compliance, accessibility, and performance optimization.
                      </p>
                      <span className="text-xs text-square-gray-dark">Requirements gathering</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Q3 2024 */}
          <div className="relative">
            <div className="absolute left-6 w-4 h-4 bg-square-gray-light rounded-full border-4 border-square-white"></div>
            <div className="ml-16">
              <div className="flex items-center gap-sm mb-md">
                <h2 className="text-xl font-semibold text-text-dark">Q3 2024</h2>
                <span className="bg-square-gray-light text-square-gray-dark px-sm py-xs rounded-sm text-xs font-medium">Future</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light opacity-50">
                  <div className="flex items-start gap-md">
                    <div className="bg-square-gray-lighter p-sm rounded-sm">
                      <span className="text-square-gray-dark">🌐</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">Multi-language AI Support</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        Expansion of AI tools to support multiple languages for global marketing campaigns.
                      </p>
                      <span className="text-xs text-square-gray-dark">Research phase</span>
                    </div>
                  </div>
                </div>

                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light opacity-50">
                  <div className="flex items-start gap-md">
                    <div className="bg-square-gray-lighter p-sm rounded-sm">
                      <span className="text-square-gray-dark">📱</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark mb-sm">Mobile AI Assistant</h4>
                      <p className="text-sm text-square-gray-dark mb-md">
                        Native mobile app for accessing AI tools and receiving campaign insights on-the-go.
                      </p>
                      <span className="text-xs text-square-gray-dark">Concept stage</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Requests */}
      <div className="mt-xl pt-xl border-t border-square-gray-light">
        <h2 className="text-2xl font-semibold text-text-dark mb-lg">Community Requests</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
            <div className="flex items-center gap-sm mb-sm">
              <span className="text-lg">👍</span>
              <span className="text-sm font-medium text-square-gray-dark">47 votes</span>
            </div>
            <h4 className="font-semibold text-text-dark mb-sm">Video Content Generator</h4>
            <p className="text-sm text-square-gray-dark">
              AI tool for generating short-form video content for social media campaigns.
            </p>
          </div>

          <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
            <div className="flex items-center gap-sm mb-sm">
              <span className="text-lg">👍</span>
              <span className="text-sm font-medium text-square-gray-dark">32 votes</span>
            </div>
            <h4 className="font-semibold text-text-dark mb-sm">A/B Test Optimizer</h4>
            <p className="text-sm text-square-gray-dark">
              Intelligent A/B testing with automated variant generation and statistical analysis.
            </p>
          </div>

          <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
            <div className="flex items-center gap-sm mb-sm">
              <span className="text-lg">👍</span>
              <span className="text-sm font-medium text-square-gray-dark">28 votes</span>
            </div>
            <h4 className="font-semibold text-text-dark mb-sm">Competitor Analysis Tool</h4>
            <p className="text-sm text-square-gray-dark">
              AI-powered competitive intelligence and market analysis for strategic planning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 