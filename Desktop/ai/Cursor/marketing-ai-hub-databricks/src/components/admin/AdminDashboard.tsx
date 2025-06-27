import { useState } from 'react';
import ContentEditor from './ContentEditor';

export type AdminView = 'dashboard' | 'content-editor' | 'media-manager' | 'settings';
export type ContentType = 'education' | 'whoWeAre' | 'aiResearchFeed' | 'aiLaunchFeed' | 'aiRoadmap' | 'aiRequestsIntake' | 'homePage' | 'mockData';

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');
  const [selectedContentType, setSelectedContentType] = useState<ContentType | null>(null);

  const handleContentTypeSelect = (contentType: ContentType) => {
    setSelectedContentType(contentType);
    setCurrentView('content-editor');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedContentType(null);
  };

  return (
    <div className="min-h-screen bg-bg-color">
      <div className="bg-white border-b border-square-gray-light">
        <div className="max-w-7xl mx-auto px-xl py-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-md">
              <button
                onClick={onBack}
                className="text-brand-blue hover:text-brand-blue-dark transition-colors duration-200 flex items-center gap-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to App
              </button>
              <div className="text-sm text-square-gray-dark">|</div>
              <h1 className="text-xl font-semibold text-text-dark">Content Management System</h1>
            </div>
            <div className="flex items-center gap-sm text-sm text-square-gray-dark">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Admin Mode
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-xl">
        {currentView === 'dashboard' ? (
          <div>
            <div className="mb-lg">
              <h2 className="text-2xl font-semibold text-text-dark mb-sm">Dashboard</h2>
              <p className="text-square-gray-dark">Manage your application content, media, and settings.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-lg">
              {/* Content Management Section */}
              <div className="bg-white rounded-lg border border-square-gray-light p-lg">
                <div className="flex items-center gap-sm mb-md">
                  <svg className="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <h3 className="font-semibold text-text-dark">Content Pages</h3>
                </div>
                <p className="text-sm text-square-gray-dark mb-md">Edit content for individual pages</p>
                <div className="space-y-sm">
                  {[
                    { key: 'homePage' as const, name: 'Home Page', desc: 'Hero content, categories, recommendations' },
                    { key: 'education' as const, name: 'Education', desc: 'Learning paths, resources, quick actions' },
                    { key: 'whoWeAre' as const, name: 'Who We Are', desc: 'Team profiles, leadership, partnerships' },
                    { key: 'aiResearchFeed' as const, name: 'AI Research Feed', desc: 'Research articles, filtering, featured content' },
                    { key: 'aiLaunchFeed' as const, name: 'AI Launch Feed', desc: 'Product launches, statistics, updates' },
                    { key: 'aiRoadmap' as const, name: 'AI Roadmap', desc: 'Quarterly plans, project progress' },
                    { key: 'aiRequestsIntake' as const, name: 'AI Requests/Intake', desc: 'Request forms, dashboard, recent requests' }
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => handleContentTypeSelect(item.key)}
                      className="w-full text-left p-sm rounded-md hover:bg-brand-blue-light transition-colors duration-200 group"
                    >
                      <div className="font-medium text-sm text-text-dark group-hover:text-brand-blue">{item.name}</div>
                      <div className="text-xs text-square-gray-dark mt-xs">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tools & Data Section */}
              <div className="bg-white rounded-lg border border-square-gray-light p-lg">
                <div className="flex items-center gap-sm mb-md">
                  <svg className="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  <h3 className="font-semibold text-text-dark">Tools & Data</h3>
                </div>
                <p className="text-sm text-square-gray-dark mb-md">Manage tools and application data</p>
                <div className="space-y-sm">
                  <button
                    onClick={() => handleContentTypeSelect('mockData')}
                    className="w-full text-left p-sm rounded-md hover:bg-brand-blue-light transition-colors duration-200 group"
                  >
                    <div className="font-medium text-sm text-text-dark group-hover:text-brand-blue">Tools Database</div>
                    <div className="text-xs text-square-gray-dark mt-xs">Manage AI tools, categories, and statuses</div>
                  </button>
                </div>
              </div>

              {/* Quick Actions Section */}
              <div className="bg-white rounded-lg border border-square-gray-light p-lg">
                <div className="flex items-center gap-sm mb-md">
                  <svg className="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <h3 className="font-semibold text-text-dark">Quick Actions</h3>
                </div>
                <p className="text-sm text-square-gray-dark mb-md">Common administrative tasks</p>
                <div className="space-y-sm">
                  <button className="w-full text-left p-sm rounded-md hover:bg-brand-blue-light transition-colors duration-200 group">
                    <div className="font-medium text-sm text-text-dark group-hover:text-brand-blue">Preview Changes</div>
                    <div className="text-xs text-square-gray-dark mt-xs">View your changes before publishing</div>
                  </button>
                  <button className="w-full text-left p-sm rounded-md hover:bg-brand-blue-light transition-colors duration-200 group">
                    <div className="font-medium text-sm text-text-dark group-hover:text-brand-blue">Backup Content</div>
                    <div className="text-xs text-square-gray-dark mt-xs">Create a backup of current content</div>
                  </button>
                  <button className="w-full text-left p-sm rounded-md hover:bg-brand-blue-light transition-colors duration-200 group">
                    <div className="font-medium text-sm text-text-dark group-hover:text-brand-blue">Import/Export</div>
                    <div className="text-xs text-square-gray-dark mt-xs">Import or export content files</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : currentView === 'content-editor' && selectedContentType ? (
          <ContentEditor
            contentType={selectedContentType}
            onBack={handleBackToDashboard}
          />
        ) : (
          <div className="text-center py-xl">
            <h2 className="text-2xl font-semibold text-text-dark mb-md">Coming Soon</h2>
            <p className="text-square-gray-dark">This section is under development.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard; 