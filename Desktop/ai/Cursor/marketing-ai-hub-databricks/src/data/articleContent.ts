// Helper function to convert title to slug
export const toSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-')     // Replace spaces with hyphens
    .replace(/-+/g, '-');     // Replace multiple hyphens with a single one
};

// Type definitions for articles
export interface ArticleAuthor {
  name: string;
  avatar?: string;
}

export interface ArticleContent {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: ArticleAuthor;
  category: ArticleCategory;
  publishedAt: string;
  readTime: number;
  featured?: boolean;
  coverImage?: string;
  tags?: string[];
}

export type ArticleCategory = 
  | 'AI Strategy'
  | 'Tool Spotlights'
  | 'Best Practices'
  | 'Case Studies'
  | 'Industry Insights'
  | 'Team Updates';

// Function to load markdown content from a file (placeholder)
const loadMarkdownContent = (filename: string): string => {
  try {
    // In browser environment, we can't use fs directly
    // This is a placeholder - in a real implementation we'd need to handle this differently
    return '';
  } catch (error) {
    console.error(`Error loading markdown file ${filename}:`, error);
    return '';
  }
};

// Article content organized by slug
export const articleContent: Record<string, ArticleContent> = {
  'ai-strategy-2025': {
    slug: 'ai-strategy-2025',
    title: 'Square Marketing AI Strategy: Looking Ahead to 2025',
    excerpt: 'Discover how our AI-first approach is transforming marketing operations, from automated customer segmentation to predictive content optimization.',
    content: `
      <h2>The Evolution of AI in Marketing</h2>
      <p>As we enter 2025, artificial intelligence continues to reshape how we approach marketing at Square. Our commitment to AI-first strategies has led to remarkable improvements in efficiency, personalization, and customer engagement.</p>
      
      <h3>Key Achievements This Year</h3>
      <ul>
        <li><strong>40% improvement</strong> in campaign conversion rates through AI-powered segmentation</li>
        <li><strong>60% reduction</strong> in content creation time using our internal AI tools</li>
        <li><strong>25% increase</strong> in customer lifetime value through predictive analytics</li>
      </ul>
      
      <h3>Looking Forward: Our 2025 Roadmap</h3>
      <p>Our focus for the coming year centers on three core pillars:</p>
      
      <h4>1. Intelligent Automation</h4>
      <p>We're expanding our suite of automated tools to handle routine marketing tasks, freeing our teams to focus on strategy and creativity. Our new automation platform will integrate with existing Square systems to provide seamless workflows.</p>
      
      <h4>2. Advanced Personalization</h4>
      <p>Using machine learning models trained on Square's extensive merchant data, we're developing hyper-personalized marketing experiences that adapt in real-time to customer behavior and preferences.</p>
      
      <h4>3. Predictive Insights</h4>
      <p>Our data science team is building predictive models that help us anticipate market trends, customer needs, and optimal campaign timing with unprecedented accuracy.</p>
      
      <h3>Getting Started</h3>
      <p>If you're interested in leveraging AI for your marketing initiatives, start by exploring our <a href="/product/audience-pond">AudiencePond</a> tool for customer segmentation, or check out <a href="/product/picasso">Picasso</a> for AI-powered content generation.</p>
      
      <p>Questions about our AI strategy? Reach out to the Marketing AI team at <a href="mailto:marketing-ai@squareup.com">marketing-ai@squareup.com</a>.</p>
    `,
    author: {
      name: 'Marketing AI Team',
      avatar: '🤖'
    },
    category: 'AI Strategy',
    publishedAt: '2025-06-30',
    readTime: 8,
    featured: true,
    coverImage: 'https://commsplat-prod-c.squarecdn.com/7c98ff82-b37b-4001-b43e-04805ef55fb9.jpg',
    tags: ['Strategy', 'AI', 'Automation', 'Personalization']
  },
  'custom-gpt-guide': {
    slug: 'custom-gpt-guide',
    title: 'A Practical Guide to Building Custom GPTs for Marketers',
    excerpt: 'Learn how to create tailored AI assistants that understand your brand, follow your workflows, and help scale repeatable marketing tasks without needing to code.',
    content: `<!-- Content from custom-gpt-guide.md would be loaded here -->`,
    author: {
      name: 'Andy McCutcheon',
      avatar: '🤖'
    },
    category: 'Best Practices',
    publishedAt: '2025-01-06',
    readTime: 8,
    featured: true,
    coverImage: 'https://commsplat-prod-c.squarecdn.com/c16d964b-e083-493e-b875-cff471a9b68c.jpg',
    tags: ['Custom GPTs', 'AI Tools', 'Automation', 'Productivity']
  },
  'ai-model-guide': {
    slug: 'ai-model-guide',
    title: 'Square Marketing AI Model Guide',
    excerpt: 'A comprehensive guide to choosing the right AI model for your marketing tasks. Learn how to match model capabilities with your specific needs for optimal results and cost efficiency.',
    content: `<!-- Content from ai-model-guide.md would be loaded here -->`,
    author: {
      name: 'Sandra Chen',
      avatar: '👩‍💼'
    },
    category: 'Best Practices',
    publishedAt: '2025-05-15',
    readTime: 10,
    coverImage: 'https://commsplat-prod-c.squarecdn.com/f9e4a339-b20b-4908-a06e-a5d9e97dd217.png',
    tags: ['AI Models', 'GPT', 'Claude', 'Best Practices']
  }
};

// Helper functions

// Get article by slug
export const getArticleBySlug = (slug: string): ArticleContent | undefined => {
  return articleContent[slug];
};

// Get all articles
export const getAllArticles = (): ArticleContent[] => {
  return Object.values(articleContent);
};

// Get featured articles
export const getFeaturedArticles = (): ArticleContent[] => {
  return Object.values(articleContent).filter(article => article.featured);
};

// Get recent articles
export const getRecentArticles = (limit: number = 3): ArticleContent[] => {
  return Object.values(articleContent)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
};

// Get articles by category
export const getArticlesByCategory = (category: string): ArticleContent[] => {
  return Object.values(articleContent).filter(article => article.category === category);
}; 