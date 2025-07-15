import React, { useState, useEffect } from 'react';
import { getFullAppContent } from '../../utils/appContentLoader';
import { AppContent } from '../../data/appContent';

interface AppDocumentationExampleProps {
  slug: string;
}

const AppDocumentationExample: React.FC<AppDocumentationExampleProps> = ({ slug }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [appContent, setAppContent] = useState<AppContent | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const content = await getFullAppContent(slug);
        if (!content) {
          throw new Error(`No content found for ${slug}`);
        }
        
        setAppContent(content);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [slug]);

  if (loading) {
    return <div className="p-4">Loading documentation...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">Error: {error}</div>;
  }

  if (!appContent || !appContent.documentation) {
    return <div className="p-4">No documentation available for this app.</div>;
  }

  const { documentation, jobsToBeDone } = appContent;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">{documentation.title}</h1>
      
      <div className="mb-6">
        <div className="text-sm text-gray-500">
          <span>Last updated: {documentation.lastUpdated}</span>
          <span className="mx-2">•</span>
          <span>Contributors: {documentation.contributors.join(', ')}</span>
        </div>
      </div>

      {jobsToBeDone && (
        <div className="mb-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h2 className="text-xl font-medium mb-4">When To Use This Tool</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-md font-medium text-gray-700">Situation</h3>
              <p className="text-gray-600">{jobsToBeDone.situation}</p>
            </div>
            
            <div>
              <h3 className="text-md font-medium text-gray-700">Motivation</h3>
              <p className="text-gray-600">{jobsToBeDone.motivation}</p>
            </div>
            
            <div>
              <h3 className="text-md font-medium text-gray-700">Outcome</h3>
              <p className="text-gray-600">{jobsToBeDone.outcome}</p>
            </div>
          </div>
        </div>
      )}

      <div 
        className="prose prose-gray max-w-none"
        dangerouslySetInnerHTML={{ __html: documentation.content }}
      />
    </div>
  );
};

export default AppDocumentationExample; 