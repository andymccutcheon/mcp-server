import { useContentData } from '../../contexts/ContentContext';
import AIRoadmapSidebar from '../common/AIRoadmapSidebar';

export default function WhoWeArePage() {
  const { content, isLoading } = useContentData('whoWeAre');



  if (isLoading) {
    return (
      <div className="text-center py-xl">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div>
        <p className="mt-md text-square-gray-dark">Loading team information...</p>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="text-center py-xl">
        <div className="text-red-600 mb-md">⚠️ Content not loaded</div>
        <p className="text-square-gray-dark">Failed to load Who We Are content. Please check the console for details.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col xl:flex-row gap-8">
      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {/* Page Header */}
        <div className="mb-xl">
          <h1 className="text-3xl font-semibold text-text-dark mb-md">{content.pageHeader?.title || 'Who We Are'}</h1>
          <p className="text-lg text-square-gray-dark">
            {content.pageHeader?.description || 'Meet the team behind Square\'s AI Marketing Hub and learn about our mission to empower marketing teams with cutting-edge artificial intelligence.'}
          </p>
        </div>

      {/* Mission Statement */}
      <div className="bg-gradient-to-r from-brand-blue-light to-brand-blue-light/50 p-xl rounded-lg mb-xl">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-text-dark mb-md">{content.mission?.title || 'Our Mission'}</h2>
          <p className="text-lg text-square-gray-dark max-w-4xl mx-auto">
            {content.mission?.description || 'To democratize AI for marketing teams by providing accessible, powerful tools that enhance creativity, improve efficiency, and drive meaningful business outcomes while maintaining ethical standards and human oversight.'}
          </p>
        </div>
      </div>

      {/* Team Sections */}
      <div className="space-y-xl">
        {/* Leadership */}
        <div>
          <h2 className="text-2xl font-semibold text-text-dark mb-lg">The Marketing AI Team</h2>
          

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {content.leadership?.map((profile: any, index: number) => (
              <div key={index} className="bg-square-white p-lg rounded-lg border border-square-gray-light text-center">
                <div className="w-20 h-20 bg-brand-blue-light rounded-full mx-auto mb-md flex items-center justify-center overflow-hidden">
                  {profile.icon && (profile.icon.includes('squarecdn.com') || profile.icon.startsWith('http')) ? (
                    <img 
                      src={profile.icon} 
                      alt={profile.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <span className="text-2xl text-brand-blue">{profile.icon || '👤'}</span>
                  )}
                </div>
                <h4 className="text-lg font-semibold text-text-dark mb-sm">{profile.name}</h4>
                <p className="text-sm text-brand-blue mb-sm">{profile.role}</p>
                <p className="text-sm text-square-gray-dark">{profile.bio}</p>
              </div>
            )) || (
              // Fallback content if no profiles in data
              <>
                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light text-center">
                  <div className="w-20 h-20 bg-brand-blue-light rounded-full mx-auto mb-md flex items-center justify-center">
                    <span className="text-2xl text-brand-blue">👨‍💼</span>
                  </div>
                  <h4 className="text-lg font-semibold text-text-dark mb-sm">Alex Chen</h4>
                  <p className="text-sm text-brand-blue mb-sm">Director of AI Marketing</p>
                  <p className="text-sm text-square-gray-dark">
                    Leading AI strategy and implementation across Square's marketing organization with 8+ years in MarTech innovation.
                  </p>
                </div>
                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light text-center">
                  <div className="w-20 h-20 bg-brand-blue-light rounded-full mx-auto mb-md flex items-center justify-center">
                    <span className="text-2xl text-brand-blue">👩‍💻</span>
                  </div>
                  <h4 className="text-lg font-semibold text-text-dark mb-sm">Sarah Martinez</h4>
                  <p className="text-sm text-brand-blue mb-sm">Senior Engineering Manager</p>
                  <p className="text-sm text-square-gray-dark">
                    Overseeing the technical development of AI tools and platform architecture with expertise in ML engineering.
                  </p>
                </div>
                <div className="bg-square-white p-lg rounded-lg border border-square-gray-light text-center">
                  <div className="w-20 h-20 bg-brand-blue-light rounded-full mx-auto mb-md flex items-center justify-center">
                    <span className="text-2xl text-brand-blue">👨‍🔬</span>
                  </div>
                  <h4 className="text-lg font-semibold text-text-dark mb-sm">Dr. David Kim</h4>
                  <p className="text-sm text-brand-blue mb-sm">AI Research Lead</p>
                  <p className="text-sm text-square-gray-dark">
                    PhD in Machine Learning, leading research initiatives and ensuring our AI implementations follow best practices.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>


        {/* Values & Principles */}
        <div>
          <h2 className="text-2xl font-semibold text-text-dark mb-lg">Our Values & Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
            {content.values?.map((value: any, index: number) => (
              <div key={index} className="bg-square-white p-md rounded-lg border border-square-gray-light">
                <div className="text-2xl mb-sm">{value.icon}</div>
                <h4 className="font-semibold text-text-dark mb-sm">{value.title}</h4>
                <p className="text-sm text-square-gray-dark">{value.description}</p>
              </div>
            )) || (
              // Fallback content
              <>
                <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
                  <div className="text-2xl mb-sm">🛡️</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Ethical AI</h4>
                  <p className="text-sm text-square-gray-dark">
                    Commitment to responsible AI development with transparency, fairness, and human oversight.
                  </p>
                </div>
                <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
                  <div className="text-2xl mb-sm">🎯</div>
                  <h4 className="font-semibold text-text-dark mb-sm">User-Centric Design</h4>
                  <p className="text-sm text-square-gray-dark">
                    Building tools that solve real marketing challenges with intuitive, accessible interfaces.
                  </p>
                </div>
                <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
                  <div className="text-2xl mb-sm">🔬</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Innovation</h4>
                  <p className="text-sm text-square-gray-dark">
                    Pushing boundaries in AI application while maintaining practical, business-focused solutions.
                  </p>
                </div>
                <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
                  <div className="text-2xl mb-sm">🤝</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Collaboration</h4>
                  <p className="text-sm text-square-gray-dark">
                    Working closely with marketing teams to understand needs and iterate on solutions.
                  </p>
                </div>
                <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
                  <div className="text-2xl mb-sm">📈</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Measurable Impact</h4>
                  <p className="text-sm text-square-gray-dark">
                    Focusing on tools that demonstrably improve efficiency, creativity, and business outcomes.
                  </p>
                </div>
                <div className="bg-square-white p-md rounded-lg border border-square-gray-light">
                  <div className="text-2xl mb-sm">🔒</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Privacy & Security</h4>
                  <p className="text-sm text-square-gray-dark">
                    Protecting customer data and ensuring secure AI implementations across all tools.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Contact & Connect */}
        <div className="bg-square-white p-lg rounded-lg border border-square-gray-light">
          <h2 className="text-2xl font-semibold text-text-dark mb-lg text-center">Connect With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg text-center">
            {content.contact?.map((contactItem: any, index: number) => (
              <div key={index}>
                <div className="text-2xl mb-sm">{contactItem.icon}</div>
                <h4 className="font-semibold text-text-dark mb-sm">{contactItem.title}</h4>
                <p className="text-sm text-square-gray-dark mb-md">{contactItem.description}</p>
                {contactItem.link ? (
                  <a href={contactItem.link} className="text-brand-blue hover:text-brand-blue-dark font-medium">
                    {contactItem.buttonText}
                  </a>
                ) : (
                  <button className="text-brand-blue hover:text-brand-blue-dark font-medium">
                    {contactItem.buttonText}
                  </button>
                )}
              </div>
            )) || (
              // Fallback content
              <>
                <div>
                  <div className="text-2xl mb-sm">💬</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Slack Channel</h4>
                  <p className="text-sm text-square-gray-dark mb-md">
                    Join Square's Marketing AI Slack channel for real-time support and community discussions.
                  </p>
                  <button className="text-brand-blue hover:text-brand-blue-dark font-medium">
                    <a href="https://square.enterprise.slack.com/archives/C08LT4DSE3G">#marketing-ai-central</a>
                  </button>
                </div>
                <div>
                  <div className="text-2xl mb-sm">📧</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Email Support</h4>
                  <p className="text-sm text-square-gray-dark mb-md">
                    Reach out to our team for technical support, feature requests, or general inquiries.
                  </p>
                  <button className="text-brand-blue hover:text-brand-blue-dark font-medium">
                    ai-marketing-support@squareup.com
                  </button>
                </div>
                <div>
                  <div className="text-2xl mb-sm">📅</div>
                  <h4 className="font-semibold text-text-dark mb-sm">Office Hours</h4>
                  <p className="text-sm text-square-gray-dark mb-md">
                    Join our weekly office hours for demos, Q&A sessions, and feature discussions.
                  </p>
                  <button className="text-brand-blue hover:text-brand-blue-dark font-medium">
                    Fridays 2-3pm PST
                  </button>
                </div>
              </>
            )}
          </div>
                  </div>
        </div>
      </div>

      {/* Right Sidebar - AI Roadmap */}
      <div className="xl:flex-shrink-0 xl:w-80 2xl:w-96">
        <AIRoadmapSidebar />
      </div>
    </div>
  );
} 