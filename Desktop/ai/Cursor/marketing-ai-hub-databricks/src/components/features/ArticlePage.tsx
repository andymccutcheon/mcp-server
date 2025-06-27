import { useParams, useNavigate } from 'react-router-dom';
import { Article } from '../../types';
import { mockArticles } from '../../data/articles';

interface ArticlePageProps {
  articles?: Article[];
}

export default function ArticlePage({ articles = mockArticles }: ArticlePageProps) {
  const { articleId } = useParams<{ articleId: string }>();
  const navigate = useNavigate();
  
  const article = articles.find(a => a.id === articleId);

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <div className="text-6xl mb-4">📄</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8 text-lg">The article you're looking for doesn't exist or may have been removed.</p>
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
    <div className="max-w-5xl mx-auto">
      {/* Navigation breadcrumb */}
      <div className="mb-6">
        <button 
          onClick={() => navigate('/')}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm inline-flex items-center gap-2 transition-colors"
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
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-xl text-white">{article.author.avatar}</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-base">{article.author.name}</p>
                <p className="text-gray-500">Author</p>
              </div>
            </div>
            
            <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
            
            <div className="flex items-center gap-6">
              <div>
                <p className="text-gray-900 font-semibold">{formatDate(article.publishedAt)}</p>
                <p className="text-gray-500">Published</p>
              </div>
              
              <div>
                <p className="text-gray-900 font-semibold">{article.readTime} min</p>
                <p className="text-gray-500">Read time</p>
              </div>
            </div>

            {article.tags && article.tags.length > 0 && (
              <>
                <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Article Content */}
        <div className="px-8 lg:px-12 py-8">
          <div 
            className="prose prose-lg max-w-none 
              prose-headings:text-gray-900 prose-headings:font-semibold
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:text-blue-700 prose-a:font-medium
              prose-strong:text-gray-900 prose-strong:font-semibold
              prose-ul:text-gray-700 prose-ol:text-gray-700
              prose-li:mb-2 prose-li:leading-relaxed
              prose-blockquote:text-gray-700 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 
              prose-blockquote:bg-blue-50 prose-blockquote:p-6 prose-blockquote:rounded-r-lg prose-blockquote:my-8
              prose-code:text-blue-600 prose-code:bg-blue-50 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm
              prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:p-6
              prose-img:rounded-lg prose-img:shadow-lg prose-img:mx-auto
              prose-hr:border-gray-200 prose-hr:my-8"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>

        {/* Article Footer */}
        <div className="px-8 lg:px-12 py-8 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Share Section */}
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

            {/* Reading stats */}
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
      </article>

      {/* Related Articles Section */}
      <div className="mt-8 bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          📖 Continue Reading
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {articles
            .filter(a => a.id !== article.id && a.category === article.category)
            .slice(0, 2)
            .map((relatedArticle) => (
              <div 
                key={relatedArticle.id}
                className="group cursor-pointer p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200"
                onClick={() => navigate(`/article/${relatedArticle.id}`)}
              >
                <div className="flex gap-4">
                  {/* Article Image */}
                  <div className="flex-shrink-0">
                    {relatedArticle.coverImage ? (
                      <img 
                        src={relatedArticle.coverImage} 
                        alt={relatedArticle.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                        <span className="text-xl text-white">{relatedArticle.author.avatar}</span>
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
        
        {/* No related articles message */}
        {articles.filter(a => a.id !== article.id && a.category === article.category).length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-3">📝</div>
            <p>No related articles found in this category.</p>
            <button 
              onClick={() => navigate('/articles')}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              Browse all articles →
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 