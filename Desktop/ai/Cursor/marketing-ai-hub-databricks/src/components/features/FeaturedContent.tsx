import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import articlesData from '../../data/content/articles.json';

interface FeaturedContentProps {
  onArticleClick: (articleId: string) => void;
}

export default function FeaturedContent({ onArticleClick }: FeaturedContentProps) {
  const navigate = useNavigate();
  // Get featured articles from JSON data
  const featuredArticles = articlesData.articles.filter(article => article.featured);
  const [currentSlide, setCurrentSlide] = useState(0);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  // Auto-scroll functionality
  useEffect(() => {
    if (featuredArticles.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredArticles.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [featuredArticles.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  if (featuredArticles.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <div className="text-center text-gray-500">
          <div className="text-4xl mb-3">📄</div>
          <p>No featured articles available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Featured Articles Auto-Scrolling Carousel */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        {/* Featured Articles Auto-Scrolling Carousel */}
        <div className="relative">
          {/* Articles Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {featuredArticles.map((article) => (
                <div
                  key={article.slug}
                  className="w-full flex-shrink-0 relative"
                >
                  {/* Cover Image */}
                  <div 
                    className="aspect-[16/7] relative overflow-hidden cursor-pointer group"
                    onClick={() => onArticleClick(article.slug)}
                  >
                    {article.coverImage ? (
                      <img 
                        src={article.coverImage} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 flex items-center justify-center">
                        <span className="text-6xl text-white">{article.author.avatar}</span>
                      </div>
                    )}
                    
                    {/* Gradient Overlay - Made darker for better text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/30"></div>
                    
                    {/* Publication Details Overlay - Left Aligned */}
                    <div className="absolute inset-0 flex items-center">
                      <div className="p-4 sm:p-6 lg:p-8 xl:p-12 max-w-2xl">
                        {/* Title - Added more top margin for breathing room */}
                        <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight group-hover:text-blue-200 transition-colors">
                          {article.title}
                        </h2>
                        
                        {/* Excerpt - Increased spacing */}
                        <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed line-clamp-2 sm:line-clamp-3">
                          {article.excerpt}
                        </p>
                        
                        {/* Meta Information */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-white/80 text-xs sm:text-sm">
                          <div className="flex items-center gap-1 sm:gap-2">
                            <span className="text-base sm:text-xl">{article.author.avatar}</span>
                            <span className="font-medium">{article.author.contributors.join(', ')}</span>
                          </div>
                          <span className="hidden sm:inline">•</span>
                          <span className="hidden sm:inline">{formatDate(article.publishedAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          {featuredArticles.length > 1 && (
            <div className="absolute bottom-3 sm:bottom-6 left-4 sm:left-12 flex gap-2">
              {featuredArticles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-white w-6 sm:w-8' 
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* View All Articles Button */}
          <div className="absolute bottom-3 sm:bottom-6 right-4 sm:right-8">
            <button 
              className="bg-white/10 text-white px-3 sm:px-4 py-2 rounded-lg font-medium text-xs sm:text-sm flex items-center gap-1 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm border border-white/20 group"
              onClick={() => navigate('/articles')}
            >
              <span className="hidden sm:inline">View all articles</span>
              <span className="sm:hidden">View all</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 