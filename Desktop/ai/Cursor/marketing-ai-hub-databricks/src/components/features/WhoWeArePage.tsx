import { useContentData } from '../../contexts/ContentContext';
// import AIRoadmapSidebar from '../common/AIRoadmapSidebar';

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
    // Remove the flex layout and just use a single column
    <div className="max-w-6xl mx-auto">
      {/* Main Content Area - Full Width */}
      <div className="w-full">
        {/* Page Header */}
        <div className="mb-xl">
          <h1 className="text-3xl font-semibold text-text-dark mb-md">{content.pageHeader.title}</h1>
          <p className="text-lg text-square-gray-dark">
            {content.pageHeader.description}
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-brand-blue-light to-brand-blue-light/50 p-xl rounded-lg mb-xl">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-text-dark mb-md">{content.mission.title}</h2>
            <p className="text-lg text-square-gray-dark max-w-4xl mx-auto">
              {content.mission.description}
            </p>
          </div>
        </div>

        {/* Team Sections */}
        <div className="space-y-xl">
          {/* Leadership */}
          <div>
            <h2 className="text-2xl font-semibold text-text-dark mb-lg">The Marketing AI Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
              {content.leadership.map((profile: any, index: number) => (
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
                  {profile.role && (
                    <p className="text-sm text-brand-blue font-medium mb-sm">{profile.role}</p>
                  )}
                  <p className="text-sm text-square-gray-dark leading-relaxed">{profile.bio}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Values & Principles */}
          <div>
            <h2 className="text-2xl font-semibold text-text-dark mb-lg">Our Values & Principles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {content.values.map((value: any, index: number) => (
                <div key={index} className="bg-square-white p-md rounded-lg border border-square-gray-light">
                  <div className="text-2xl mb-sm">{value.icon}</div>
                  <h4 className="font-semibold text-text-dark mb-sm">{value.title}</h4>
                  <p className="text-sm text-square-gray-dark leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Connect */}
          <div className="bg-square-white p-lg rounded-lg border border-square-gray-light">
            <h2 className="text-2xl font-semibold text-text-dark mb-lg text-center">Connect With Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg text-center">
              {content.contact.map((contactItem: any, index: number) => (
                <div key={index}>
                  <div className="text-2xl mb-sm">{contactItem.icon}</div>
                  <h4 className="font-semibold text-text-dark mb-sm">{contactItem.title}</h4>
                  <p className="text-sm text-square-gray-dark mb-md leading-relaxed">{contactItem.description}</p>
                  {contactItem.link ? (
                    <a 
                      href={contactItem.link} 
                      className="text-brand-blue hover:text-brand-blue-dark font-medium transition-colors"
                      target={contactItem.link.startsWith('http') ? '_blank' : '_self'}
                      rel={contactItem.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {contactItem.buttonText}
                    </a>
                  ) : (
                    <span className="text-brand-blue font-medium">
                      {contactItem.buttonText}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Roadmap Sidebar - Hidden for now */}
      {/* 
      <div className="xl:flex-shrink-0 xl:w-80 2xl:w-96">
        <AIRoadmapSidebar />
      </div>
      */}
    </div>
  );
} 