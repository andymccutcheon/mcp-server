import { Tool, ToolCategory } from '../../types';
import ToolGrid from './ToolGrid';

interface AllProductsPageProps {
  tools: Tool[];
  favorites: string[];
  onFavoriteToggle: (toolId: string) => void;
  selectedCategory?: ToolCategory;
  onClearFilter?: () => void;
  searchQuery?: string;
  onClearSearch?: () => void;
}

export default function AllProductsPage({
  tools,
  favorites,
  onFavoriteToggle,
  selectedCategory,
  onClearFilter,
  searchQuery = '',
  onClearSearch
}: AllProductsPageProps) {
  const categories = [
    'Live Prototypes',
    'Internal Infrastructure',
    'Production Apps',
    'AIDA-Supported Apps'
  ] as const;

  // Filter tools based on selected category and search query
  const filteredTools = tools.filter(tool => {
    // Category filter
    const matchesCategory = !selectedCategory || tool.category === selectedCategory;
    
    // Search filter
    const matchesSearch = !searchQuery || 
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  const getPageTitle = () => {
    if (searchQuery) {
      return `Search: "${searchQuery}"`;
    }
    if (selectedCategory) {
      return selectedCategory;
    }
    return "All Products";
  };

  const getPageDescription = () => {
    if (searchQuery) {
      return `Showing search results for "${searchQuery}"`;
    }
    if (selectedCategory) {
      return getCategoryDescription(selectedCategory);
    }
    return "Discover our comprehensive suite of AI-powered marketing tools and solutions across all development stages.";
  };

  // If search query exists or specific category is selected, show filtered results
  if (searchQuery || selectedCategory) {
    return (
      <div className="space-y-8">
        {/* Page header with filter info */}
        <div>
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-3xl font-semibold text-gray-900">
              {getPageTitle()}
            </h1>
            <div className="flex space-x-2">
              {searchQuery && onClearSearch && (
                <button
                  onClick={onClearSearch}
                  className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Clear Search
                </button>
              )}
              {selectedCategory && onClearFilter && (
                <button
                  onClick={onClearFilter}
                  className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Clear Filter
                </button>
              )}
            </div>
          </div>
          <p className="text-lg text-gray-600 leading-relaxed">
            {getPageDescription()}
          </p>
          <div className="mt-4 text-sm text-gray-500">
            Showing {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
          </div>
        </div>

        {/* Filtered Tools Grid */}
        <ToolGrid
          tools={filteredTools}
          favorites={favorites}
          onFavoriteToggle={onFavoriteToggle}
        />
      </div>
    );
  }

  // Show all categories when no filter is applied
  return (
    <div className="space-y-12">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">
          All Products
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Discover our comprehensive suite of AI-powered marketing tools and solutions across all development stages.
        </p>
        <div className="mt-4 text-sm text-gray-500">
          Showing {tools.length} total {tools.length === 1 ? 'tool' : 'tools'} across all categories
        </div>
      </div>

      {/* All Categories */}
      {categories.map((category) => {
        const categoryTools = tools.filter(tool => tool.category === category);
        
        if (categoryTools.length === 0) return null;

        return (
          <div key={category} className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                {category}
              </h3>
              <p className="text-gray-600 mb-6">
                {getCategoryDescription(category)}
              </p>
              <div className="text-sm text-gray-500 mb-4">
                {categoryTools.length} {categoryTools.length === 1 ? 'tool' : 'tools'}
              </div>
            </div>
            
            <ToolGrid
              tools={categoryTools}
              favorites={favorites}
              onFavoriteToggle={onFavoriteToggle}
            />
          </div>
        );
      })}
    </div>
  );
}

function getCategoryDescription(category: string): string {
  const descriptions: Record<string, string> = {
    'Live Prototypes': 'Early-stage tools and experimental solutions using App Script, Databricks, and other rapid development platforms.',
    'Internal Infrastructure': 'Backend systems and integrations that power our Marketing AI ecosystem.',
    'Production Apps': 'Fully deployed tools and vendor integrations actively used in production environments.',
    'AIDA-Supported Apps': 'Cross-organizational and Block-wide initiatives supported by our AI development team.'
  };
  return descriptions[category] || '';
} 