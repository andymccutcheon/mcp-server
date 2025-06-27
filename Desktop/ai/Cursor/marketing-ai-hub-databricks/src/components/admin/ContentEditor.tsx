import { useState, useEffect } from 'react';
import { ContentType } from './AdminDashboard';
import { loadContent, saveContent } from '../../utils/contentLoader';
import { useContent } from '../../contexts/ContentContext';

interface ContentEditorProps {
  contentType: ContentType;
  onBack: () => void;
}

const ContentEditor: React.FC<ContentEditorProps> = ({ contentType, onBack }) => {
  const { updateContent: updateContextContent } = useContent();
  const [content, setContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load content on mount or when contentType changes
  useEffect(() => {
    loadContentData();
  }, [contentType]);

  const loadContentData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await loadContent(contentType);
      setContent(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load content');
      console.error('Error loading content:', err);
      
      // For development, create empty content structure
      setContent({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!content) return;
    
    setIsSaving(true);
    setError(null);
    
    try {
      await saveContent(contentType, content);
      
      // Update the content context so changes are immediately reflected
      updateContextContent(contentType, content);
      
      setHasChanges(false);
      
      // Show success message
      alert('Content saved successfully! Changes are now live.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save content');
      console.error('Error saving content:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateContent = (path: string[], value: any) => {
    setContent((prev: any) => {
      const updated = JSON.parse(JSON.stringify(prev));
      let current = updated;
      
      for (let i = 0; i < path.length - 1; i++) {
        if (!current[path[i]]) {
          current[path[i]] = {};
        }
        current = current[path[i]];
      }
      
      current[path[path.length - 1]] = value;
      return updated;
    });
    setHasChanges(true);
  };

  const renderFormField = (key: string, value: any, path: string[] = []): JSX.Element => {
    const currentPath = [...path, key];
    const fieldId = currentPath.join('.');
    
    if (value === null || value === undefined) {
      return (
        <div key={fieldId} className="mb-md">
          <label htmlFor={fieldId} className="block text-sm font-medium text-text-dark mb-sm">
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
          </label>
          <input
            id={fieldId}
            type="text"
            value=""
            onChange={(e) => updateContent(currentPath, e.target.value)}
            className="w-full px-sm py-sm border border-square-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
            placeholder="Enter value..."
          />
        </div>
      );
    }
    
    if (typeof value === 'string') {
      return (
        <div key={fieldId} className="mb-md">
          <label htmlFor={fieldId} className="block text-sm font-medium text-text-dark mb-sm">
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
          </label>
          {value.length > 100 ? (
            <textarea
              id={fieldId}
              value={value}
              onChange={(e) => updateContent(currentPath, e.target.value)}
              rows={4}
              className="w-full px-sm py-sm border border-square-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
            />
          ) : (
            <input
              id={fieldId}
              type="text"
              value={value}
              onChange={(e) => updateContent(currentPath, e.target.value)}
              className="w-full px-sm py-sm border border-square-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
            />
          )}
        </div>
      );
    }
    
    if (typeof value === 'number') {
      return (
        <div key={fieldId} className="mb-md">
          <label htmlFor={fieldId} className="block text-sm font-medium text-text-dark mb-sm">
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
          </label>
          <input
            id={fieldId}
            type="number"
            value={value}
            onChange={(e) => updateContent(currentPath, parseFloat(e.target.value))}
            className="w-full px-sm py-sm border border-square-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
          />
        </div>
      );
    }
    
    if (typeof value === 'boolean') {
      return (
        <div key={fieldId} className="mb-md">
          <label className="flex items-center gap-sm">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => updateContent(currentPath, e.target.checked)}
              className="rounded border-square-gray-light focus:ring-brand-blue focus:ring-2"
            />
            <span className="text-sm font-medium text-text-dark">
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </span>
          </label>
        </div>
      );
    }
    
    if (Array.isArray(value)) {
      return (
        <div key={fieldId} className="mb-lg">
          <div className="flex items-center justify-between mb-sm">
            <label className="block text-sm font-medium text-text-dark">
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </label>
            <button
              onClick={() => {
                const newItem = typeof value[0] === 'string' ? '' : typeof value[0] === 'object' ? {} : null;
                updateContent(currentPath, [...value, newItem]);
              }}
              className="text-sm bg-brand-blue text-white px-sm py-xs rounded-md hover:bg-brand-blue-dark transition-colors duration-200"
            >
              Add Item
            </button>
          </div>
          <div className="border border-square-gray-light rounded-md p-md bg-gray-50">
            {value.map((item: any, index: number) => (
              <div key={index} className="mb-md last:mb-0 p-sm bg-white rounded border">
                <div className="flex items-center justify-between mb-sm">
                  <span className="text-sm font-medium text-square-gray-dark">Item {index + 1}</span>
                  <button
                    onClick={() => {
                      const newArray = value.filter((_: any, i: number) => i !== index);
                      updateContent(currentPath, newArray);
                    }}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
                {typeof item === 'object' && item !== null
                  ? Object.entries(item).map(([subKey, subValue]) =>
                      renderFormField(subKey, subValue, [...currentPath, index.toString()])
                    )
                  : renderFormField('value', item, [...currentPath, index.toString()])
                }
              </div>
            ))}
          </div>
        </div>
      );
    }
    
    if (typeof value === 'object' && value !== null) {
      return (
        <div key={fieldId} className="mb-lg">
          <h4 className="text-md font-semibold text-text-dark mb-md border-b border-square-gray-light pb-sm">
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
          </h4>
          <div className="pl-md border-l-2 border-square-gray-light">
            {Object.entries(value).map(([subKey, subValue]) =>
              renderFormField(subKey, subValue, currentPath)
            )}
          </div>
        </div>
      );
    }
    
    return <div key={fieldId}>Unsupported type: {typeof value}</div>;
  };

  const getContentTypeDisplayName = (type: ContentType): string => {
    const names: Record<ContentType, string> = {
      education: 'Education Page',
      whoWeAre: 'Who We Are Page',
      aiResearchFeed: 'AI Research Feed',
      aiLaunchFeed: 'AI Launch Feed',
      aiRoadmap: 'AI Roadmap',
      aiRequestsIntake: 'AI Requests/Intake',
      homePage: 'Home Page',
      mockData: 'Tools Database'
    };
    return names[type] || type;
  };

  if (isLoading) {
    return (
      <div className="text-center py-xl">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div>
        <p className="mt-md text-square-gray-dark">Loading content...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-lg">
        <div className="flex items-center gap-md mb-md">
          <button
            onClick={onBack}
            className="text-brand-blue hover:text-brand-blue-dark transition-colors duration-200 flex items-center gap-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-text-dark mb-sm">
              Edit {getContentTypeDisplayName(contentType)}
            </h2>
            <p className="text-square-gray-dark">Make changes to your content below and save when ready.</p>
          </div>
          <div className="flex items-center gap-sm">
            {hasChanges && (
              <span className="text-sm text-yellow-600 bg-yellow-100 px-sm py-xs rounded">
                Unsaved changes
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={isSaving || !hasChanges}
              className="bg-brand-blue text-white px-md py-sm rounded-md hover:bg-brand-blue-dark transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-sm"
            >
              {isSaving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-lg p-md bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center gap-sm">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-red-800 font-medium">Error</span>
          </div>
          <p className="text-red-700 mt-sm">{error}</p>
        </div>
      )}

      {/* Content Form */}
      {content && (
        <div className="bg-white rounded-lg border border-square-gray-light p-lg">
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            {Object.entries(content).map(([key, value]) => renderFormField(key, value))}
          </form>
        </div>
      )}
    </div>
  );
};

export default ContentEditor; 