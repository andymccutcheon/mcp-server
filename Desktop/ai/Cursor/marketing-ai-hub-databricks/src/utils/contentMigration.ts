import { Tool } from '../types';
import { AppContent, AppDocumentation, AppJobsToBeDone } from '../data/appContent';

// Convert product name to slug
const toSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-')     // Replace spaces with hyphens
    .replace(/-+/g, '-');     // Replace multiple hyphens with a single one
};

/**
 * Browser-compatible utility to migrate content from the old format to the new format
 */
export const migrateContentFromMockData = (mockTools: Tool[]): Record<string, AppContent> => {
  const appContent: Record<string, AppContent> = {};

  mockTools.forEach((tool) => {
    const slug = tool.id;
    
    // Create the app content entry
    const content: AppContent = {
      slug,
      jobsToBeDone: tool.jobsToBeDone as AppJobsToBeDone || undefined,
      documentation: tool.documentation as AppDocumentation || undefined
    };

    // Add to the appContent object
    appContent[slug] = content;
  });

  return appContent;
};

/**
 * Generate a download of documentation content as markdown files (browser-compatible)
 */
export const downloadDocumentationAsMarkdown = (
  mockTools: Tool[]
): void => {
  mockTools.forEach((tool) => {
    if (tool.documentation?.content) {
      const content = tool.documentation.content;
      const blob = new Blob([content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      
      // Create a temporary anchor element to trigger download
      const a = document.createElement('a');
      a.href = url;
      a.download = `${tool.id}.md`;
      a.click();
      
      // Clean up
      URL.revokeObjectURL(url);
      console.log(`Download initiated for ${tool.id}.md`);
    }
  });
};

/**
 * Generate the full appContent.ts file content (browser-compatible)
 */
export const generateAppContentFileContent = (appContent: Record<string, AppContent>): string => {
  // Start with the imports and type definitions
  let fileContent = `import { readFileSync } from 'fs';
import { join } from 'path';

// Helper function to convert product name to slug
export const toSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^\w\\s-]/g, '') // Remove special characters
    .replace(/\\s+/g, '-')     // Replace spaces with hyphens
    .replace(/-+/g, '-');     // Replace multiple hyphens with a single one
};

// Type definitions
export interface AppJobsToBeDone {
  situation: string;
  motivation: string;
  outcome: string;
}

export interface AppDocumentation {
  title: string;
  contributors: string[];
  lastUpdated: string;
  content: string;
}

export interface AppContent {
  slug: string;
  jobsToBeDone?: AppJobsToBeDone;
  documentation?: AppDocumentation;
}

// Function to load markdown content from a file
const loadMarkdownContent = (filename: string): string => {
  try {
    // In browser environment, we can't use fs directly
    // This is a placeholder - in a real implementation we'd need to handle this differently
    return '';
  } catch (error) {
    console.error(\`Error loading markdown file \${filename}:\`, error);
    return '';
  }
};

// App content organized by slug
export const appContent: Record<string, AppContent> = ${JSON.stringify(appContent, null, 2)};

// Helper function to get app content by slug
export const getAppContentBySlug = (slug: string): AppContent | undefined => {
  return appContent[slug];
};

// Helper function to get jobsToBeDone by slug 
export const getJobsToBeDoneBySlug = (slug: string): AppJobsToBeDone | undefined => {
  return appContent[slug]?.jobsToBeDone;
};

// Helper function to get documentation by slug
export const getDocumentationBySlug = (slug: string): AppDocumentation | undefined => {
  return appContent[slug]?.documentation;
};

// Export a function to get all slugs
export const getAllSlugs = (): string[] => {
  return Object.keys(appContent);
};`;

  return fileContent;
};

/**
 * Download the generated appContent.ts file (browser-compatible)
 */
export const downloadAppContentFile = (appContent: Record<string, AppContent>): void => {
  const fileContent = generateAppContentFileContent(appContent);
  const blob = new Blob([fileContent], { type: 'text/typescript' });
  const url = URL.createObjectURL(blob);
  
  // Create a temporary anchor element to trigger download
  const a = document.createElement('a');
  a.href = url;
  a.download = 'appContent.ts';
  a.click();
  
  // Clean up
  URL.revokeObjectURL(url);
  console.log('appContent.ts file download initiated');
};

// Example usage in a component:
// 
// import { mockTools } from '../data/mockData';
// import { migrateContentFromMockData, downloadDocumentationAsMarkdown, downloadAppContentFile } from '../utils/contentMigration';
// 
// const handleMigration = () => {
//   // Migrate the content
//   const appContent = migrateContentFromMockData(mockTools);
//   
//   // Download documentation as markdown files
//   downloadDocumentationAsMarkdown(mockTools);
//   
//   // Download the appContent.ts file
//   downloadAppContentFile(appContent);
// };
//
// return (
//   <button onClick={handleMigration}>Migrate Content</button>
// ); 