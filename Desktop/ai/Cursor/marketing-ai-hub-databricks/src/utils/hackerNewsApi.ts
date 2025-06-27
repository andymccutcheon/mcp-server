// Hacker News API utility functions
const HN_API_BASE = 'https://hacker-news.firebaseio.com/v0';

export interface HackerNewsItem {
  id: number;
  title: string;
  url?: string;
  text?: string;
  by: string;
  time: number;
  score: number;
  descendants?: number;
  type: 'story' | 'comment' | 'job' | 'ask' | 'show' | 'poll';
}

export interface ProcessedHNItem {
  id: number;
  title: string;
  url: string;
  author: string;
  timeAgo: string;
  score: number;
  comments: number;
  category: string;
  relevanceScore: number;
  summary: string;
}

// AI-related keywords for filtering content
const AI_KEYWORDS = [
  'ai', 'artificial intelligence', 'machine learning', 'ml', 'deep learning',
  'neural network', 'llm', 'gpt', 'chatgpt', 'openai', 'anthropic', 'claude',
  'gemini', 'bard', 'copilot', 'generative ai', 'prompt engineering',
  'fine-tuning', 'embedding', 'vector', 'rag', 'retrieval augmented',
  'multimodal', 'diffusion', 'stable diffusion', 'midjourney', 'dall-e',
  'transformer', 'bert', 'algorithm', 'data science', 'prediction'
];

// Marketing-specific AI keywords
const MARKETING_AI_KEYWORDS = [
  'marketing', 'advertising', 'campaign', 'personalization', 'recommendation',
  'customer', 'analytics', 'conversion', 'targeting', 'segmentation',
  'attribution', 'optimization', 'a/b test', 'content generation',
  'social media', 'email marketing', 'seo', 'sem', 'crm', 'martech',
  'adtech', 'programmatic', 'retargeting', 'lead generation', 'sales',
  'customer experience', 'cx', 'user experience', 'ux', 'engagement',
  'brand', 'branding', 'creative', 'copywriting', 'content marketing',
  'influencer', 'social listening', 'sentiment analysis', 'market research',
  'growth hacking', 'funnel', 'retention', 'churn', 'lifetime value'
];

// Ethics and AI safety keywords
const ETHICS_AI_KEYWORDS = [
  'ethics', 'bias', 'fairness', 'safety', 'alignment', 'responsible ai',
  'explainable', 'transparency', 'accountability', 'governance', 'regulation',
  'privacy', 'gdpr', 'data protection', 'surveillance', 'discrimination',
  'algorithmic bias', 'ai safety', 'ai governance', 'ai policy', 'ai law',
  'deepfake', 'misinformation', 'disinformation', 'fake news', 'manipulation',
  'consent', 'human rights', 'digital rights', 'ai ethics', 'trustworthy ai'
];

// General AI news keywords (broader AI developments)
const GENERAL_AI_KEYWORDS = [
  'breakthrough', 'research', 'study', 'paper', 'model', 'dataset',
  'benchmark', 'performance', 'capability', 'limitation', 'advance',
  'innovation', 'discovery', 'development', 'release', 'launch',
  'funding', 'investment', 'startup', 'acquisition', 'ipo',
  'competition', 'race', 'partnership', 'collaboration', 'open source',
  'api', 'platform', 'tool', 'framework', 'library', 'sdk'
];

// Generate intelligent summary based on title and URL
function generateSummary(title: string, url: string = '', category: string): string {
  const domain = url ? new URL(url).hostname.replace('www.', '') : '';
  const lowerTitle = title.toLowerCase();
  
  // Marketing AI specific summaries
  if (category === 'Marketing AI') {
    if (lowerTitle.includes('personalization') || lowerTitle.includes('personalized')) {
      return 'Explore how AI is revolutionizing personalized marketing experiences, from dynamic content to individualized customer journeys that drive engagement and conversion.';
    }
    if (lowerTitle.includes('analytics') || lowerTitle.includes('data')) {
      return 'Discover AI-powered analytics tools that transform marketing data into actionable insights, enabling data-driven decision making and performance optimization.';
    }
    if (lowerTitle.includes('content') || lowerTitle.includes('generation') || lowerTitle.includes('creative')) {
      return 'Learn about AI content generation tools that help marketers create compelling copy, visuals, and campaigns at scale while maintaining brand consistency.';
    }
    if (lowerTitle.includes('customer') || lowerTitle.includes('experience')) {
      return 'Insights into AI-driven customer experience optimization, from chatbots to predictive support and personalized service delivery.';
    }
    if (lowerTitle.includes('advertising') || lowerTitle.includes('ad')) {
      return 'Latest developments in AI-powered advertising technology, including programmatic buying, creative optimization, and audience targeting innovations.';
    }
    return 'Insights into how artificial intelligence is transforming marketing strategies, customer engagement, and campaign effectiveness in the digital age.';
  }
  
  // Ethics & Safety summaries
  if (category === 'Ethics & Safety') {
    if (lowerTitle.includes('bias') || lowerTitle.includes('fairness')) {
      return 'Critical examination of AI bias and fairness issues, with strategies for building more equitable AI systems and addressing algorithmic discrimination.';
    }
    if (lowerTitle.includes('safety') || lowerTitle.includes('alignment')) {
      return 'AI safety research and alignment efforts to ensure artificial intelligence systems remain beneficial, controllable, and aligned with human values.';
    }
    if (lowerTitle.includes('privacy') || lowerTitle.includes('data protection')) {
      return 'Important discussions on AI privacy implications, data protection regulations, and best practices for responsible data handling in AI systems.';
    }
    if (lowerTitle.includes('regulation') || lowerTitle.includes('policy') || lowerTitle.includes('governance')) {
      return 'Analysis of AI governance frameworks, regulatory developments, and policy initiatives shaping the responsible development of artificial intelligence.';
    }
    if (lowerTitle.includes('deepfake') || lowerTitle.includes('misinformation')) {
      return 'Examination of AI-generated content risks, including deepfakes and misinformation, along with detection and mitigation strategies.';
    }
    return 'Important discussions on AI ethics, safety measures, and responsible development of artificial intelligence technology for societal benefit.';
  }
  
  // General AI News summaries
  if (category === 'General AI News') {
    if (lowerTitle.includes('breakthrough') || lowerTitle.includes('research')) {
      return 'Latest AI research breakthroughs and scientific discoveries that could shape the future of artificial intelligence and its applications.';
    }
    if (lowerTitle.includes('funding') || lowerTitle.includes('investment') || lowerTitle.includes('startup')) {
      return 'AI industry developments including startup funding, investments, acquisitions, and market trends shaping the artificial intelligence landscape.';
    }
    if (lowerTitle.includes('model') || lowerTitle.includes('release') || lowerTitle.includes('launch')) {
      return 'New AI model releases, platform launches, and technological developments from leading AI companies and research institutions.';
    }
    if (lowerTitle.includes('competition') || lowerTitle.includes('race')) {
      return 'Coverage of the AI competition landscape, including industry rivalries, technological races, and strategic positioning among AI leaders.';
    }
    return 'General AI news covering industry developments, technological advances, and trends shaping the artificial intelligence ecosystem.';
  }
  
  // Domain-specific summaries based on URL
  if (domain.includes('techcrunch')) {
    return 'Breaking news and analysis from the tech industry, covering the latest AI developments and their business implications.';
  }
  if (domain.includes('arxiv')) {
    return 'Academic research paper presenting new findings and methodologies in artificial intelligence and machine learning.';
  }
  if (domain.includes('mit.edu') || domain.includes('stanford.edu')) {
    return 'University research exploring cutting-edge AI concepts with potential for real-world applications and industry impact.';
  }
  if (domain.includes('openai.com')) {
    return 'Official updates from OpenAI on their latest AI models, research findings, and platform developments.';
  }
  
  // Generic AI summary
  return 'Explore this AI development and its potential impact on technology, business, and society in the rapidly evolving artificial intelligence landscape.';
}

// Categorize content based on title and keywords
function categorizeContent(title: string, url: string = ''): { category: string; relevanceScore: number } {
  const text = `${title} ${url}`.toLowerCase();
  let maxScore = 0;
  let bestCategory = 'General AI News';
  
  const categories = {
    'Marketing AI': [...MARKETING_AI_KEYWORDS],
    'Ethics & Safety': [...ETHICS_AI_KEYWORDS],
    'General AI News': [...GENERAL_AI_KEYWORDS]
  };
  
  for (const [category, keywords] of Object.entries(categories)) {
    const score = keywords.reduce((acc, keyword) => {
      const matches = (text.match(new RegExp(keyword, 'g')) || []).length;
      return acc + matches;
    }, 0);
    
    if (score > maxScore) {
      maxScore = score;
      bestCategory = category;
    }
  }
  
  return { category: bestCategory, relevanceScore: maxScore };
}

// Check if content is AI-related
function isAIRelated(title: string, url: string = ''): boolean {
  const text = `${title} ${url}`.toLowerCase();
  return [...AI_KEYWORDS, ...MARKETING_AI_KEYWORDS, ...ETHICS_AI_KEYWORDS, ...GENERAL_AI_KEYWORDS].some(keyword => 
    text.includes(keyword)
  );
}

// Format time ago
function timeAgo(timestamp: number): string {
  const now = Date.now() / 1000;
  const diff = now - timestamp;
  
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

// Fetch a single item from HN API
async function fetchItem(id: number): Promise<HackerNewsItem | null> {
  try {
    const response = await fetch(`${HN_API_BASE}/item/${id}.json`);
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error(`Error fetching item ${id}:`, error);
    return null;
  }
}

// Process HN item into our format
async function processItem(item: HackerNewsItem): Promise<ProcessedHNItem | null> {
  if (!item.url || !item.title) return null;
  
  const { category, relevanceScore } = categorizeContent(item.title, item.url);
  const summary = generateSummary(item.title, item.url, category);
  
  return {
    id: item.id,
    title: item.title,
    url: item.url,
    author: item.by,
    timeAgo: timeAgo(item.time),
    score: item.score,
    comments: item.descendants || 0,
    category,
    relevanceScore,
    summary
  };
}

// Fetch AI-related research feed
export async function fetchAIResearchFeed(): Promise<ProcessedHNItem[]> {
  try {
    // Get top stories
    const topStoriesResponse = await fetch(`${HN_API_BASE}/topstories.json`);
    if (!topStoriesResponse.ok) throw new Error('Failed to fetch top stories');
    
    const topStoryIds: number[] = await topStoriesResponse.json();
    
    // Fetch first 100 stories and filter for AI content
    const storyPromises = topStoryIds.slice(0, 100).map(fetchItem);
    const stories = await Promise.all(storyPromises);
    
    const validStories = stories.filter((story): story is HackerNewsItem => 
      story !== null && story.type === 'story' && isAIRelated(story.title, story.url)
    );
    
    // Process and sort by relevance score
    const processedPromises = validStories.map(processItem);
    const processedStories = await Promise.all(processedPromises);
    
    return processedStories
      .filter((story): story is ProcessedHNItem => story !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20); // Return top 20 AI stories
      
  } catch (error) {
    console.error('Error fetching AI research feed:', error);
    return [];
  }
}

// Fetch stories by category
export async function fetchAIStoriesByCategory(category: string): Promise<ProcessedHNItem[]> {
  const allStories = await fetchAIResearchFeed();
  
  if (category === 'All Research') {
    return allStories;
  }
  
  return allStories.filter(story => story.category === category);
}