import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import articlesData from '../../data/content/articles.json';
import glossaryData from '../../data/content/glossary.json';

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    contributors: string[];
    label: string;
  };
  category: string;
  publishedAt: string;
  readTime: number;
  featured?: boolean;
  coverImage?: string;
  tags?: string[];
}

// Enhanced utility function that handles overlapping terms properly
const processTooltips = (content: string): string => {
  const processedTerms = new Set<string>();
  let processedContent = content;
  
  // Sort terms by length (longest first) to prioritize longer matches
  const sortedTerms = Object.entries(glossaryData.terms).sort(
    ([a], [b]) => b.length - a.length
  );
  
  // Track processed positions to avoid conflicts
  const processedRanges: Array<{start: number, end: number}> = [];
  
  // Process each term in the glossary
  sortedTerms.forEach(([term, definition]) => {
    if (processedTerms.has(term)) return;
    
    // Create regex for the term (handles both single words and phrases)
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = term.includes(' ') 
      ? new RegExp(`(?<!<[^>]*?)${escapedTerm}(?![^<]*?>)`, 'gi')
      : new RegExp(`(?<!<[^>]*?)\\b${escapedTerm}\\b(?![^<]*?>)`, 'gi');
    
    let match;
    let firstMatchProcessed = false;
    let newContent = processedContent;
    let offset = 0;
    
    // Find all matches and process only the first one that doesn't conflict
    while ((match = regex.exec(processedContent)) !== null) {
      const matchStart = match.index;
      const matchEnd = match.index + match[0].length;
      
      // Check if this match overlaps with any already processed range
      const hasConflict = processedRanges.some(range => 
        (matchStart >= range.start && matchStart < range.end) ||
        (matchEnd > range.start && matchEnd <= range.end) ||
        (matchStart <= range.start && matchEnd >= range.end)
      );
      
      // If no conflict and we haven't processed a match for this term yet
      if (!hasConflict && !firstMatchProcessed) {
        const beforeMatch = newContent.substring(0, matchStart + offset);
        const afterMatch = newContent.substring(matchEnd + offset);
        const replacement = `<span class="tooltip" data-tooltip="${definition.replace(/"/g, '&quot;')}" data-term="${term}">${match[0]}</span>`;
        
        newContent = beforeMatch + replacement + afterMatch;
        
        // Track this processed range (adjusted for the new content length)
        processedRanges.push({
          start: matchStart + offset,
          end: matchStart + offset + replacement.length
        });
        
        // Adjust offset for next iterations
        offset += replacement.length - match[0].length;
        firstMatchProcessed = true;
        break; // Only process first non-conflicting match
      }
      
      // Prevent infinite loop
      if (regex.lastIndex === match.index) {
        regex.lastIndex++;
      }
    }
    
    processedContent = newContent;
    processedTerms.add(term);
  });
  
  return processedContent;
};

export default function ArticlePage() {
  const { articleId } = useParams<{ articleId: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Fetch article content
  useEffect(() => {
    async function loadArticleContent() {
      if (!articleId) return;
      
      try {
        setIsLoading(true);
        setError(null);
        
        // Find the article by slug in the JSON data
        const foundArticle = articlesData.articles.find(article => article.slug === articleId);
        
        if (!foundArticle) {
          setError('Article not found');
          setIsLoading(false);
          return;
        }
        
        // Process tooltips for first instances only
        const processedArticle = {
          ...foundArticle,
          content: processTooltips(foundArticle.content)
        };
        
        setArticle(processedArticle);
        
        // Get related articles (any other articles, excluding current)
        const related = articlesData.articles.filter(a => 
          a.slug !== articleId
        ).slice(0, 2);
        
        setRelatedArticles(related);
      } catch (err) {
        console.error('Error loading article:', err);
        setError('Failed to load article');
      } finally {
        setIsLoading(false);
      }
    }
    
    loadArticleContent();
  }, [articleId]);

  // Add tooltip positioning effect
  useEffect(() => {
    const handleTooltipPositioning = () => {
      const tooltips = document.querySelectorAll('.tooltip[data-tooltip]');
      
      tooltips.forEach((tooltip) => {
        const handleMouseEnter = () => {
          // Get the tooltip element and its pseudo-element
          const rect = tooltip.getBoundingClientRect();
          const viewportWidth = window.innerWidth;
          const tooltipWidth = 650; // Updated max width
          const tooltipLeft = rect.left + rect.width / 2 - tooltipWidth / 2;
          
          // Calculate if tooltip would overflow
          let adjustedLeft = '50%';
          let transform = 'translateX(-50%)';
          
          if (tooltipLeft < 10) {
            // Would overflow left side
            adjustedLeft = '10px';
            transform = 'translateX(0)';
          } else if (tooltipLeft + tooltipWidth > viewportWidth - 10) {
            // Would overflow right side
            adjustedLeft = 'auto';
            transform = 'translateX(-100%)';
            (tooltip as HTMLElement).style.setProperty('--tooltip-right', '10px');
          }
          
          // Apply positioning
          (tooltip as HTMLElement).style.setProperty('--tooltip-left', adjustedLeft);
          (tooltip as HTMLElement).style.setProperty('--tooltip-transform', transform);
        };
        
        tooltip.addEventListener('mouseenter', handleMouseEnter);
        
        // Cleanup
        return () => tooltip.removeEventListener('mouseenter', handleMouseEnter);
      });
    };

    // Run after DOM updates
    const timeoutId = setTimeout(handleTooltipPositioning, 100);
    
    return () => clearTimeout(timeoutId);
  }, [article]);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-400 text-xl">Loading article...</div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <div className="text-6xl mb-4">📄</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8 text-lg">{error || "The article you're looking for doesn't exist or may have been removed."}</p>
          <button 
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
          >
            <span>←</span>
            Back to AI Hub
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Navigation breadcrumb */}
      <div className="mb-6">
        <button 
          onClick={() => navigate('/articles')}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm inline-flex items-center gap-2 transition-colors mr-4"
        >
          <span>←</span>
          Back to Articles
        </button>
        <button 
          onClick={() => navigate('/')}
          className="text-gray-500 hover:text-gray-700 font-medium text-sm inline-flex items-center gap-2 transition-colors"
        >
          <span>←</span>
          Back to AI Hub
        </button>
      </div>

      <article className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        {/* Hero Section */}
        {article.coverImage && (
          <div className="aspect-[21/9] relative overflow-hidden">
            <img 
              src={article.coverImage} 
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          </div>
        )}

        {/* Article Header */}
        <div className="px-8 lg:px-12 pt-8 pb-6 border-b border-gray-200">
          {/* Category Badge */}
          <div className="mb-6">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-blue-100 text-blue-800 border border-blue-200">
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed max-w-4xl">
            {article.excerpt}
          </p>

          {/* Article Meta */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-4 author-info-container">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-xl text-white">{article.author.avatar}</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-base">{article.author.contributors.join(", ")}</p>
                <p className="text-gray-500">
                  {article.author.contributors.length === 1 ? "Contributing Author" : "Contributing Authors"}
                </p>
              </div>
            </div>
            
            <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
            
            <div className="flex items-center gap-6">
              <div>
                <p className="text-gray-900 font-semibold">{formatDate(article.publishedAt)}</p>
                <p className="text-gray-500">Published</p>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="px-8 lg:px-12 py-8">
          <div 
            className="prose prose-lg max-w-none 
              prose-headings:text-gray-900 prose-headings:font-semibold
              prose-h2:mt-12 prose-h2:mb-6
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:text-blue-700 prose-a:font-medium
              prose-strong:text-gray-900 prose-strong:font-semibold
              prose-ul:text-gray-700 prose-ol:text-gray-700
              prose-li:mb-2 prose-li:leading-relaxed
              prose-blockquote:border-l-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:py-6 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:my-8 prose-blockquote:flex prose-blockquote:flex-col prose-blockquote:justify-center prose-blockquote:not-italic
              prose-code:text-[0.85rem]
              prose-table:my-8 prose-table:border-collapse prose-table:w-full
              prose-thead:bg-gray-50 prose-th:border prose-th:border-gray-300 prose-th:px-4 prose-th:py-3 prose-th:text-left prose-th:font-semibold prose-th:text-gray-900
              prose-td:border prose-td:border-gray-300 prose-td:px-4 prose-td:py-3 prose-td:text-gray-700"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>

        {/* Custom CSS for enhanced tooltips */}
        <style jsx>{`
          .tooltip {
            position: relative;
            cursor: help;
            color: #2563eb;
            font-weight: 500;
            border-bottom: 1px dotted #2563eb;
          }
          
          .tooltip:hover {
            color: #1d4ed8;
          }
          
          .tooltip[data-tooltip]:hover::after {
            content: attr(data-tooltip);
            position: absolute;
            bottom: 100%;
            left: var(--tooltip-left, 50%);
            right: var(--tooltip-right, auto);
            transform: var(--tooltip-transform, translateX(-50%));
            margin-bottom: 8px;
            padding: 12px 16px;
            background-color: #1f2937;
            color: white;
            border-radius: 8px;
            font-size: 14px;
            font-weight: normal;
            line-height: 1.4;
            white-space: normal;
            min-width: 250px !important;
            max-width: 350px !important;
            width: max-content !important;
            word-wrap: break-word;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            pointer-events: none;
            text-align: center;
          }
          
          .tooltip[data-tooltip]:hover::before {
            content: '';
            position: absolute;
            bottom: 100%;
            left: var(--tooltip-left, 50%);
            right: var(--tooltip-right, auto);
            transform: var(--tooltip-transform, translateX(-50%));
            margin-bottom: 2px;
            border: 6px solid transparent;
            border-top-color: #1f2937;
            z-index: 1001;
            pointer-events: none;
          }
          
          /* Adjust arrow position for right-aligned tooltips */
          .tooltip[data-tooltip][style*="--tooltip-right"]:hover::before {
            left: auto;
            right: 20px;
            transform: none;
          }
          
          /* Force smaller font size for pre code blocks */
          .prose pre code {
            font-size: 0.85rem !important;
          }
          
          /* Fix blockquote padding */
          .prose blockquote {
            padding: 1.5rem !important;
            margin: 2rem 0 !important;
            background-color: #eff6ff !important;
            border-left: 4px solid #3b82f6 !important;
            border-radius: 0 0.5rem 0.5rem 0 !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            font-style: normal !important;
          }
          
          /* Author info container minimum width */
          .author-info-container {
            min-width: 350px !important;
          }
          
          /* Enhanced table styling */
          .prose table {
            margin: 2rem 0 !important;
            border-collapse: separate !important;
            border-spacing: 0 !important;
            width: 100% !important;
            background: white !important;
            border-radius: 12px !important;
            overflow: hidden !important;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06) !important;
            border: 1px solid #e5e7eb !important;
          }
          
          .prose thead {
            background: linear-gradient(to right, #1f2937, #374151, #1f2937) !important;
          }
          
          .prose th {
            padding: 1rem 1.25rem !important;
            font-weight: 600 !important;
            font-size: 0.9rem !important;
            color: white !important;
            text-align: left !important;
            letter-spacing: 0.025em !important;
            border-bottom: 2px solid #4b5563 !important;
            border-right: 1px solid #4b5563 !important;
            position: relative !important;
          }
          
          .prose th:last-child {
            border-right: none !important;
          }
          
          .prose td {
            padding: 1rem 1.25rem !important;
            color: #4b5563 !important;
            border-bottom: 1px solid #f3f4f6 !important;
            border-right: 1px solid #f9fafb !important;
            vertical-align: top !important;
            line-height: 1.5 !important;
          }
          
          .prose td:last-child {
            border-right: none !important;
          }
          
          .prose tbody tr:hover {
            background-color: #f9fafb !important;
          }
          
          .prose tbody tr:last-child td {
            border-bottom: none !important;
          }
          
          /* Special styling for first column (often contains main labels) */
          .prose td:first-child {
            font-weight: 500 !important;
            background-color: #fefefe !important;
          }
          
          /* Keep header cells consistent - override first-child styling for th elements */
          .prose th:first-child {
            font-weight: 600 !important;
            color: white !important;
            background: none !important;
          }

          /* Enhanced spacing for table cells with emojis */
          .prose td {
            font-size: 0.8rem !important;
          }
          
          /* Better spacing around table */
          .prose table + * {
            margin-top: 2rem !important;
          }
          
          .prose * + table {
            margin-top: 2rem !important;
          }
        `}</style>

        {/* Article Footer - Removed per user request */}
        {/* 
        <div className="px-8 lg:px-12 py-8 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this article</h3>
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors">
                  📧 Email
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors">
                  🔗 Copy Link
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors">
                  💬 Slack
                </button>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 mb-2">
                Thanks for reading! 👏
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>📚 {article.readTime} min read</span>
                <span>📅 {formatDate(article.publishedAt)}</span>
              </div>
            </div>
          </div>
        </div>
        */}
      </article>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            📖 Continue Reading
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {relatedArticles.map((relatedArticle) => (
              <div 
                key={relatedArticle.slug}
                className="group cursor-pointer p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200"
                onClick={() => navigate(`/article/${relatedArticle.slug}`)}
              >
                <div className="flex gap-4">
                  {/* Article Image - Larger size for more horizontal space */}
                  <div className="flex-shrink-0 self-center">
                    {relatedArticle.coverImage ? (
                      <img 
                        src={relatedArticle.coverImage} 
                        alt={relatedArticle.title}
                        className="w-28 h-28 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                        <span className="text-2xl text-white">{relatedArticle.author.avatar}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Article Content */}
                  <div className="flex-grow min-w-0">
                    {/* Category */}
                    <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                      {relatedArticle.category}
                    </span>
                    
                    {/* Title */}
                    <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {relatedArticle.title}
                    </h3>
                    
                    {/* Excerpt */}
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>
                    
                    {/* Meta */}
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{relatedArticle.author.name}</span>
                      <span>•</span>
                      <span>{formatDate(relatedArticle.publishedAt)}</span>
                      <span>•</span>
                      <span>{relatedArticle.readTime} min</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 