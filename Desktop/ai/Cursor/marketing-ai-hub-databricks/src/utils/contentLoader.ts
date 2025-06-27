import { ContentType } from '../components/admin/AdminDashboard';

// Import all content files
import educationContent from '../data/content/education.json';
import whoWeAreContent from '../data/content/whoWeAre.json';
import aiResearchFeedContent from '../data/content/aiResearchFeed.json';
import aiLaunchFeedContent from '../data/content/aiLaunchFeed.json';
import aiRoadmapContent from '../data/content/aiRoadmap.json';
import aiRequestsIntakeContent from '../data/content/aiRequestsIntake.json';
import homePageContent from '../data/content/homePage.json';
import { mockTools, mockUser } from '../data/mockData';

const contentMap = {
  education: educationContent,
  whoWeAre: whoWeAreContent,
  aiResearchFeed: aiResearchFeedContent,
  aiLaunchFeed: aiLaunchFeedContent,
  aiRoadmap: aiRoadmapContent,
  aiRequestsIntake: aiRequestsIntakeContent,
  homePage: homePageContent,
  mockData: { mockTools, mockUser },
};

export const loadContent = async (contentType: ContentType): Promise<any> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const content = contentMap[contentType];
  if (!content) {
    throw new Error(`Content type '${contentType}' not found`);
  }
  
  return content;
};

export const saveContent = async (contentType: ContentType, content: any): Promise<void> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real implementation, this would save to a backend
  // For now, we'll just log the save operation
  console.log(`Saving content for ${contentType}:`, content);
  
  // In development, we can't actually save to the JSON files
  // This would be handled by the backend API in production
  localStorage.setItem(`cms_${contentType}`, JSON.stringify(content));
  
  return;
}; 