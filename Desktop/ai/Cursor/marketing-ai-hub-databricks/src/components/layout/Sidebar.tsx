import { ToolCategory, ToolStatus } from '../../types';
import clsx from 'clsx';
import { useState } from 'react';

interface SidebarProps {
  isOpen: boolean;
  selectedCategory?: ToolCategory;
  selectedStatus?: ToolStatus;
  onCategorySelect: (category?: ToolCategory) => void;
  onStatusSelect: (status?: ToolStatus) => void;
  onClose: () => void;
  onNavigateHome?: () => void;
  onNavigateToView?: (view: 'home' | 'products' | 'favorites' | 'ai-research-feed' | 'ai-launch-feed' | 'ai-requests-intake' | 'who-we-are' | 'admin' | 'articles' | 'ai-glossary') => void;
  currentView?: 'home' | 'products' | 'favorites' | 'ai-research-feed' | 'ai-launch-feed' | 'ai-requests-intake' | 'who-we-are' | 'admin' | 'articles' | 'ai-glossary';
}

const productCategories: ToolCategory[] = [
  'Live Prototypes',
  // 'Internal Infrastructure', 
  // 'Production Apps',
  // 'AIDA-Supported Apps',
];

const mainPages = [
  'AI Launch Feed',
  'AI Requests/Intake',
  'Who We Are',
];

const contentPages = [
  'Articles',
 // 'AI Research Feed',
 // 'AI Glossary',
];

export default function Sidebar({
  isOpen,
  selectedCategory,
  selectedStatus: _selectedStatus,
  onCategorySelect,
  onStatusSelect: _onStatusSelect,
  onClose,
  onNavigateHome,
  onNavigateToView,
  currentView,
}: SidebarProps) {
  const [isProductsExpanded, setIsProductsExpanded] = useState(true);
  const [isContentExpanded, setIsContentExpanded] = useState(true);

  const handleCategoryClick = (category: ToolCategory) => {
    // Navigate to products page first
    if (onNavigateToView) {
      onNavigateToView('products');
    }
    // Then set the category filter
    onCategorySelect(category);
  };

  const handleMainPageClick = (page: string) => {
    const viewMap: Record<string, Parameters<NonNullable<typeof onNavigateToView>>[0]> = {
      'AI Research Feed': 'ai-research-feed',
      'AI Launch Feed': 'ai-launch-feed',
      'AI Requests/Intake': 'ai-requests-intake',
      'Who We Are': 'who-we-are',
      'Favorites': 'favorites'
    };
    const view = viewMap[page];
    if (view && onNavigateToView) {
      onNavigateToView(view);
    }
  };

  const handleContentPageClick = (page: string) => {
    const viewMap: Record<string, Parameters<NonNullable<typeof onNavigateToView>>[0]> = {
      'Articles': 'articles',
      'AI Research Feed': 'ai-research-feed',
      'AI Glossary': 'ai-glossary',
      'Favorites': 'favorites'
    };
    const view = viewMap[page];
    if (view && onNavigateToView) {
      onNavigateToView(view);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={clsx(
          'bg-white transition-all duration-200 ease-in-out overflow-y-auto flex-shrink-0 min-h-screen',
          {
            'w-56': isOpen,
            'w-0 md:w-0': !isOpen,
          }
        )}
      >
        <div className={clsx('h-full', {
          'block': isOpen,
          'hidden': !isOpen
        })}>
          <div className="p-6">
            {/* Close button for mobile */}
            <div className="flex justify-between items-center mb-6 md:hidden">
              <h2 className="text-lg font-semibold text-gray-900">Navigation</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-md"
                aria-label="Close navigation"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Items */}
            <nav className="space-y-2">
              {/* Home */}
              <button
                onClick={onNavigateHome}
                className={clsx(
                  'w-full text-left px-4 py-2 text-sm rounded-md transition-all duration-200 ease-in-out flex items-center gap-2',
                  {
                    'bg-blue-50 text-blue-600 font-medium': currentView === 'home',
                    'text-gray-900 hover:bg-gray-100 hover:text-gray-900': currentView !== 'home',
                  }
                )}
              >
                Home
              </button>

              {/* Products */}
              <div>
                <button
                  onClick={() => {
                    if (onNavigateToView) {
                      onNavigateToView('products');
                    }
                    setIsProductsExpanded(!isProductsExpanded);
                  }}
                  className={clsx(
                    'w-full flex items-center justify-between px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ease-in-out',
                    {
                      'bg-blue-50 text-blue-600': currentView === 'products',
                      'text-gray-900 hover:bg-gray-100 hover:text-gray-900': currentView !== 'products',
                    }
                  )}
                >
                  <span>Products</span>
                  <svg 
                    className={clsx('w-4 h-4 transition-transform duration-200', {
                      'transform rotate-90': isProductsExpanded
                    })}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                {isProductsExpanded && (
                  <div className="pl-4 space-y-1 mt-2">
                    {productCategories.map((category) => (
                      <button
                        key={category}
                        onClick={() => handleCategoryClick(category)}
                        className={clsx(
                          'w-full text-left px-4 py-2 text-sm rounded-md transition-all duration-200 ease-in-out',
                          {
                            'bg-blue-50 text-blue-600 font-medium': category === selectedCategory && currentView === 'products',
                            'text-gray-900 hover:bg-gray-100 hover:text-gray-900': !(category === selectedCategory && currentView === 'products'),
                          }
                        )}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Content */}
              <div>
                <button
                  onClick={() => setIsContentExpanded(!isContentExpanded)}
                  className={clsx(
                    'w-full flex items-center justify-between px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ease-in-out',
                    {
                      'bg-blue-50 text-blue-600': currentView === 'articles' || currentView === 'ai-research-feed' || currentView === 'ai-glossary',
                      'text-gray-900 hover:bg-gray-100 hover:text-gray-900': currentView !== 'articles' && currentView !== 'ai-research-feed' && currentView !== 'ai-glossary',
                    }
                  )}
                >
                  <span>Content</span>
                  <svg 
                    className={clsx('w-4 h-4 transition-transform duration-200', {
                      'transform rotate-90': isContentExpanded
                    })}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                {isContentExpanded && (
                  <div className="pl-4 space-y-1 mt-2">
                    {contentPages.map((page) => (
                      <button
                        key={page}
                        onClick={() => handleContentPageClick(page)}
                        className={clsx(
                          'w-full text-left px-4 py-2 text-sm rounded-md transition-all duration-200 ease-in-out',
                          {
                            'bg-blue-50 text-blue-600 font-medium': 
                              (page === 'Articles' && currentView === 'articles') ||
                              (page === 'AI Research Feed' && currentView === 'ai-research-feed') ||
                              (page === 'AI Glossary' && currentView === 'ai-glossary'),
                            'text-gray-900 hover:bg-gray-100 hover:text-gray-900': 
                              !((page === 'Articles' && currentView === 'articles') ||
                                (page === 'AI Research Feed' && currentView === 'ai-research-feed') ||
                                (page === 'AI Glossary' && currentView === 'ai-glossary')),
                          }
                        )}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Main Pages */}
              {mainPages.map((page) => {
                const viewMap: Record<string, typeof currentView> = {
                  'AI Research Feed': 'ai-research-feed',
                  'AI Launch Feed': 'ai-launch-feed',
                  'AI Requests/Intake': 'ai-requests-intake',
                  'Who We Are': 'who-we-are'
                };
                const pageView = viewMap[page];
                
                return (
                  <button
                    key={page}
                    onClick={() => handleMainPageClick(page)}
                    className={clsx(
                      'w-full text-left px-4 py-2 text-sm rounded-md transition-all duration-200 ease-in-out',
                      {
                        'bg-blue-50 text-blue-600 font-medium': currentView === pageView,
                        'text-gray-900 hover:bg-gray-100 hover:text-gray-900': currentView !== pageView,
                      }
                    )}
                  >
                    {page}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
} 