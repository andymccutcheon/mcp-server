import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ContentType } from '../components/admin/AdminDashboard';
import { loadContent } from '../utils/contentLoader';

interface ContentContextType {
  getContent: (contentType: ContentType) => any;
  updateContent: (contentType: ContentType, content: any) => void;
  refreshContent: (contentType: ContentType) => Promise<void>;
  isLoading: (contentType: ContentType) => boolean;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

interface ContentProviderProps {
  children: ReactNode;
}

export const ContentProvider: React.FC<ContentProviderProps> = ({ children }) => {
  const [contentCache, setContentCache] = useState<Record<string, any>>({});
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  const getContent = (contentType: ContentType) => {
    console.log(`Getting content for ${contentType}:`, contentCache[contentType]);
    return contentCache[contentType] || null;
  };

  const isLoading = (contentType: ContentType) => {
    return loadingStates[contentType] || false;
  };

  const updateContent = (contentType: ContentType, content: any) => {
    console.log(`Updating content for ${contentType}:`, content);
    // Update cache
    setContentCache(prev => ({ ...prev, [contentType]: content }));
    
    // Save to localStorage
    localStorage.setItem(`cms_${contentType}`, JSON.stringify(content));
  };

  const refreshContent = async (contentType: ContentType) => {
    console.log(`Refreshing content for ${contentType}...`);
    setLoadingStates(prev => ({ ...prev, [contentType]: true }));
    
    try {
      // Check for localStorage override first
      const savedContent = localStorage.getItem(`cms_${contentType}`);
      if (savedContent) {
        console.log(`Found saved content for ${contentType}`);
        const parsedContent = JSON.parse(savedContent);
        setContentCache(prev => ({ ...prev, [contentType]: parsedContent }));
        setLoadingStates(prev => ({ ...prev, [contentType]: false }));
        return;
      }

      // Load default content
      console.log(`Loading default content for ${contentType}...`);
      const defaultContent = await loadContent(contentType);
      console.log(`Default content loaded for ${contentType}:`, defaultContent);
      
      setContentCache(prev => ({ ...prev, [contentType]: defaultContent }));
    } catch (error) {
      console.error(`Error refreshing content for ${contentType}:`, error);
    } finally {
      setLoadingStates(prev => ({ ...prev, [contentType]: false }));
    }
  };

  // Load initial content on mount
  useEffect(() => {
    const contentTypes: ContentType[] = [
      'education', 'whoWeAre', 'aiResearchFeed', 'aiLaunchFeed', 
      'aiRoadmap', 'aiRequestsIntake', 'homePage', 'mockData'
    ];

    console.log('ContentProvider: Loading initial content...');
    contentTypes.forEach(contentType => {
      refreshContent(contentType);
    });
  }, []);

  const value: ContentContextType = {
    getContent,
    updateContent,
    refreshContent,
    isLoading
  };

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

// Simplified hook for getting specific content
export const useContentData = (contentType: ContentType) => {
  const { getContent, isLoading: checkLoading, refreshContent } = useContent();
  const [content, setContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log(`useContentData effect for ${contentType}`);
    
    const checkContent = () => {
      const currentContent = getContent(contentType);
      const currentLoading = checkLoading(contentType);
      
      console.log(`useContentData - ${contentType}: content=`, currentContent, 'loading=', currentLoading);
      
      setContent(currentContent);
      setIsLoading(currentLoading || !currentContent);
    };

    // Initial check
    checkContent();

    // Set up polling to check for content updates
    const interval = setInterval(checkContent, 100);

    return () => clearInterval(interval);
  }, [contentType, getContent, checkLoading]);

  return { content, isLoading, refresh: () => refreshContent(contentType) };
}; 