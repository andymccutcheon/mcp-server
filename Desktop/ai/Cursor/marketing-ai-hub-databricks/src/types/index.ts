export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: ToolCategory;
  status: ToolStatus;
  techStack: string[];
  links: {
    primary?: string;
    documentation?: string;
    github?: string;
  };
  launchDate?: string;
  owner?: string;
  metadata?: {
    lastUpdated?: string;
    team?: string;
    version?: string;
  };
  jobsToBeDone?: {
    situation: string;
    motivation: string;
    outcome: string;
  };
  documentation?: {
    title?: string;
    content: string;
    lastUpdated?: string;
    contributors?: string[];
  };
}

export type ToolCategory = 
  | 'Live Prototypes'
  | 'Internal Infrastructure'
  | 'Production Apps'
  | 'AIDA-Supported Apps'
  | 'Infrastructure'
  | 'AIDA-Supported'
  | 'Educational Resources';

export type ToolStatus = 
  | 'Active'
  | 'Beta'
  | 'Prototype'
  | 'Deprecated'
  | 'Coming Soon';

export interface User {
  id: string;
  name: string;
  email: string;
  favorites: string[]; // Tool IDs
}

export interface SearchFilters {
  category?: ToolCategory;
  status?: ToolStatus;
  techStack?: string;
  query?: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  category: ArticleCategory;
  publishedAt: string;
  readTime: number; // in minutes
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