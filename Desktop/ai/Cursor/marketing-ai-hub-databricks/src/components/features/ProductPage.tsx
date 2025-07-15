import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Tool } from '../../types';
import Button from '../common/Button';
import { getFullAppContent } from '../../utils/appContentLoader';
import { AppContent, getAppContentBySlug } from '../../data/appContent';

interface ProductPageProps {
  tools: Tool[];
}

export default function ProductPage({ tools }: ProductPageProps) {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string>('all');
  const [appContent, setAppContent] = useState<AppContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [documentSections, setDocumentSections] = useState<{ id: string; title: string }[]>([]);
  
  const tool = tools.find(t => t.id === productId);

  // Scroll to top when component mounts or productId changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);
  
  // Load app content from the new content structure if available
  useEffect(() => {
    if (!productId) return;
    
    const loadContent = async () => {
      try {
        setIsLoading(true);
        console.log(`ProductPage: Loading content for ${productId}`);
        
        // Debug: Check what documentSections are before loading
        console.log('Initial documentSections:', documentSections);
        
        // Try to load content using the new slug-based system
        const content = await getFullAppContent(productId);
        console.log(`ProductPage: Content loaded:`, content);
        
        if (content) {
          setAppContent(content);
          if (content.documentation) {
            console.log(`ProductPage: Documentation HTML content length:`, content.documentation.content?.length || 0);
            console.log(`ProductPage: Documentation HTML sample:`, content.documentation.content?.substring(0, 100));
            console.log(`ProductPage: Documentation title:`, content.documentation.title);
            
            // Extract sections from the content
            extractSectionsFromContent(content.documentation.content);
          } else {
            console.log('ProductPage: No documentation found in content');
          }
        } else {
          console.log('ProductPage: No content returned from getFullAppContent');
        }
      } catch (error) {
        console.error('Error loading app content:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    // Check if this product exists in the new content structure
    const contentExists = getAppContentBySlug(productId);
    console.log(`ProductPage: Does content exist for ${productId}?`, !!contentExists);
    
    if (contentExists) {
      loadContent();
    } else {
      console.log(`ProductPage: No content found for slug ${productId}, skipping load`);
    }
  }, [productId]); // Remove documentSections from dependencies

  // Extract basic section info from HTML content (still useful for future use)
  const extractSectionsFromContent = (htmlContent: string | undefined) => {
    if (!htmlContent) {
      setDocumentSections([{ id: 'overview', title: 'Overview' }]);
      return;
    }
    
    try {
      // Use RegExp to find section IDs and titles
      const sections = [];
      
      // Look for section tags with IDs
      const sectionRegex = /<section\s+id=["']([^"']+)["'][^>]*>[\s\S]*?<h2[^>]*>(.*?)<\/h2>/g;
      let match;
      
      while ((match = sectionRegex.exec(htmlContent)) !== null) {
        sections.push({
          id: match[1],
          title: match[2].replace(/<[^>]+>/g, '') // Remove any HTML tags from title
        });
      }
      
      // If no sections found, look for h2 elements with IDs
      if (sections.length === 0) {
        const h2Regex = /<h2[^>]*id=["']([^"']+)["'][^>]*>(.*?)<\/h2>/g;
        while ((match = h2Regex.exec(htmlContent)) !== null) {
          sections.push({
            id: match[1],
            title: match[2].replace(/<[^>]+>/g, '') // Remove any HTML tags from title
          });
        }
      }
      
      // If still no sections found, use default
      if (sections.length === 0) {
        setDocumentSections([{ id: 'overview', title: 'Overview' }]);
      } else {
        console.log('Extracted sections:', sections);
        setDocumentSections(sections);
      }
    } catch (error) {
      console.error('Error extracting sections from content:', error);
      // Fallback to default section
      setDocumentSections([{ id: 'overview', title: 'Overview' }]);
    }
  };

  // Check if this is Picasso (now using the slug format)
  // Removed unused isPicasso variable

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'all' || sectionId === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection(sectionId === 'all' ? 'all' : 'overview');
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      // Account for the fixed header and section navigation
      const headerOffset = 150;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Get Jobs To Be Done either from the new structure or the old one
  const jobsToBeDone = appContent?.jobsToBeDone || tool?.jobsToBeDone;
  
  // Get documentation either from the new structure or the old one
  const documentation = appContent?.documentation || tool?.documentation;
  
  // Update active section based on scroll position
  useEffect(() => {
    if (documentSections.length <= 1) return;
    
    const handleScroll = () => {
      // Only check scroll position if we have documentation content loaded
      if (!documentation || !documentation.content) return;
      
      // Find the current section in view
      const currentPosition = window.pageYOffset;
      
      // Check each section's position
      for (let i = documentSections.length - 1; i >= 0; i--) {
        const section = documentSections[i];
        const element = document.getElementById(section.id);
        
        if (element) {
          // Adjust for header offset
          const position = element.offsetTop - 170;
          
          if (currentPosition >= position) {
            if (activeSection !== section.id) {
              setActiveSection(section.id);
            }
            break;
          }
        }
      }
    };
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Call once to set initial active section
    handleScroll();
    
    // Clean up
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [documentSections, documentation, activeSection]);

  // Removed unused documentationSections constant

  if (!tool && !appContent) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or may have been removed.</p>
          <Button onClick={() => navigate('/')} variant="primary">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const handlePrimaryAction = () => {
    if (tool?.links.primary) {
      window.open(tool.links.primary, '_blank', 'noopener,noreferrer');
    }
  };

  // Use the new content structure if available, otherwise fall back to the tool object
  const productName = appContent?.slug ? appContent.slug : tool?.name;
  const productDescription = tool?.description || '';
  const productCategory = tool?.category || '';
  const productStatus = tool?.status || '';
  const productIcon = tool?.icon || '';
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-8">
        <div className="space-y-6">
          {/* Product Icon */}
          <div>
            {productIcon && productIcon.startsWith('http') ? (
              <img 
                src={productIcon} 
                alt={`${productName} icon`}
                className="w-[150px] h-[150px] rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : (
              <div className="w-[150px] h-[150px] rounded-full bg-gray-100 flex items-center justify-center">
                <span className="text-6xl" role="img" aria-label="Tool icon">
                  {productIcon || '🔧'}
                </span>
              </div>
            )}
            {productIcon && productIcon.startsWith('http') && (
              <div className="hidden w-[150px] h-[150px] rounded-full bg-gray-100 flex items-center justify-center">
                <span className="text-6xl" role="img" aria-label="Tool icon fallback">
                  🔧
                </span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {appContent?.documentation?.title || productName}
              </h1>
              {/* Add owner below title */}
              {tool?.owner && (
                <p className="text-lg text-gray-500 mb-4">
                  by: {tool.owner}
                </p>
              )}
              {(productCategory || productStatus) && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {productCategory && (
                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                      {productCategory}
                    </span>
                  )}
                  {productStatus && (
                    <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                      {productStatus}
                    </span>
                  )}
                </div>
              )}
            </div>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {productDescription}
            </p>

            {/* Add launch date below description */}
            {tool?.launchDate && (
              <p className="text-base text-gray-500">
                Launched: {tool.launchDate}
              </p>
            )}

            {/* When to Use This Tool Section */}
            {jobsToBeDone && (
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">🎯</span>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900">When to Use This Tool</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-red-600 text-sm">📍</span>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-gray-900 mb-1">You're in this situation:</h3>
                      <p className="text-sm text-gray-700">{jobsToBeDone.situation}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-yellow-600 text-sm">💡</span>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-gray-900 mb-1">You need to:</h3>
                      <p className="text-sm text-gray-700">{jobsToBeDone.motivation}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 text-sm">🎯</span>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-gray-900 mb-1">So you can:</h3>
                      <p className="text-sm text-gray-700">{jobsToBeDone.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {tool && tool.links.primary && (
              <div className="flex gap-3 pt-2">
                <Button 
                  variant="primary" 
                  onClick={handlePrimaryAction}
                  className="whitespace-nowrap"
                >
                  Use it now →
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* App Documentation Section */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-pulse text-gray-400">Loading documentation...</div>
          </div>
        ) : documentation ? (
          <>
            
            {/* Article Content */}
            <div className="px-8 lg:px-12 py-8">
              {/* Documentation content is already rendered with internal metadata
                 from the JSON standardized format, so we don't need the header here */}
              
              {/* Documentation Content */}
              <div>
                <div 
                  className="prose prose-lg max-w-none 
                    prose-headings:text-gray-900 prose-headings:font-semibold
                    prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-gray-200
                    prose-h3:text-xl prose-h3:font-semibold prose-h3:text-gray-800 prose-h3:mt-8
                    prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                    prose-a:text-blue-600 prose-a:no-underline hover:prose-a:text-blue-700 prose-a:font-medium
                    prose-strong:text-gray-900 prose-strong:font-semibold
                    prose-ul:text-gray-700 prose-ol:text-gray-700
                    prose-li:mb-2 prose-li:leading-relaxed
                    prose-blockquote:text-gray-700 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 
                    prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-r-lg prose-blockquote:my-6
                    prose-code:text-blue-600 prose-code:bg-blue-50 prose-code:px-2 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                    prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:p-4
                    prose-img:rounded-lg prose-img:shadow-sm prose-img:mx-auto
                    prose-hr:border-gray-200 prose-hr:my-6"
                  dangerouslySetInnerHTML={{ __html: documentation.content }}
                />
                
                {/* Back to Top Button - show when content is lengthy */}
                {documentSections.length > 2 && (
                  <div className="flex justify-center mt-8 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                      Back to top
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="px-8 lg:px-12 py-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Documentation</h2>
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed mb-6">
                  Comprehensive documentation and guides for using {productName}. This section contains detailed information 
                  about features, implementation guides, API references, and best practices.
                </p>
                
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">📚</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Documentation Coming Soon</h3>
                  <p className="text-gray-600 mb-4">
                    We're working on comprehensive documentation for this tool. In the meantime, 
                    you can start using the application directly.
                  </p>
                  {tool?.links.primary && (
                    <Button 
                      variant="primary" 
                      onClick={handlePrimaryAction}
                      className="whitespace-nowrap"
                    >
                      Launch {productName} →
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
} 