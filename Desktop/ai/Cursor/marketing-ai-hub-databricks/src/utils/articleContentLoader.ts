import { ArticleContent, getArticleBySlug } from '../data/articleContent';

// In a browser environment, we can't use filesystem APIs directly
// This function simulates loading markdown content but would need to be implemented
// differently in a real application (e.g., using fetch to get the content from a server)
export const loadArticleContent = async (slug: string): Promise<ArticleContent | undefined> => {
  try {
    // Get the base article content
    const article = getArticleBySlug(slug);
    if (!article) {
      return undefined;
    }
    
    // In a real implementation, we would fetch the markdown content here
    // For now, we'll just simulate a delay and return the existing content
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Return the article object
    return article;
  } catch (error) {
    console.error(`Error loading article for ${slug}:`, error);
    return undefined;
  }
};

// Example implementation for loading article content directly from the network
export const fetchArticleContent = async (slug: string): Promise<string | undefined> => {
  try {
    // In a real implementation, we would fetch the markdown file from a server
    const response = await fetch(`/data/content/articles/${slug}.md`);
    if (!response.ok) {
      throw new Error(`Failed to fetch article content: ${response.statusText}`);
    }
    return await response.text();
  } catch (error) {
    console.error(`Error fetching article content for ${slug}:`, error);
    return undefined;
  }
};

// Function to get full article content with loaded content
export const getFullArticleContent = async (slug: string): Promise<ArticleContent | undefined> => {
  try {
    const article = getArticleBySlug(slug);
    if (!article) {
      return undefined;
    }
    
    // Clone the article content to avoid modifying the original
    const fullArticle: ArticleContent = { ...article };
    
    // If the content is a reference to a markdown file, load it
    if (fullArticle.content.includes('<!-- Content from') || fullArticle.content.trim() === '') {
      const content = await fetchArticleContent(slug);
      if (content) {
        fullArticle.content = content;
      }
    }
    
    return fullArticle;
  } catch (error) {
    console.error(`Error getting full article content for ${slug}:`, error);
    return undefined;
  }
}; 