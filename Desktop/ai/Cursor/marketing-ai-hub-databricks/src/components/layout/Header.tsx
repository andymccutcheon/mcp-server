import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../common/SearchBar';
import Button from '../common/Button';

interface HeaderProps {
  onSearch: (query: string) => void;
  onMenuToggle: () => void;
  showFavoritesOnly: boolean;
  onFavoritesToggle: () => void;
}

export default function Header({ 
  onSearch, 
  onMenuToggle, 
  showFavoritesOnly, 
  onFavoritesToggle 
}: HeaderProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
  };

  const handleSearch = () => {
    console.log('Search executed with query:', searchQuery);
    // Only trigger search if there's an actual query
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const handleSubmitRequestClick = () => {
    navigate('/ai-requests-intake');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleFavoritesClick = () => {
    navigate('/favorites');
    onFavoritesToggle(); // Keep the existing toggle functionality
  };

  return (
    <header className="bg-square-white sticky top-0 z-50">
      {/* Site Description - Gradient bar matching stats bar */}
      <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white text-center px-4 sm:px-6 lg:px-8 py-1">
        <p className="text-sm max-w-4xl mx-auto leading-relaxed">
          Your central destination for AI-powered marketing tools, resources, and insights.
        </p>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:grid grid-cols-[auto_1fr_auto_auto] items-center gap-lg px-lg py-lg">
        {/* Left: Menu toggle and title */}
        <div className="flex items-center gap-md">
          <Button
            variant="icon"
            onClick={onMenuToggle}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
          
          <button
            onClick={handleHomeClick}
            className="text-xl font-semibold text-text-dark hover:text-blue-600 transition-colors duration-200 cursor-pointer"
            aria-label="Go to home page"
          >
            go/marketingaihub
          </button>
        </div>

        {/* Center: Search bar */}
        <div className="w-full">
          <SearchBar
            placeholder="Search tools, resources, and documentation..."
            value={searchQuery}
            onChange={handleSearchChange}
            onSearchButtonClick={handleSearch}
            aria-label="Search tools and resources"
          />
        </div>

        {/* Submit Request Button */}
        <div className="flex items-center">
          <Button
            variant="primary"
            onClick={handleSubmitRequestClick}
            className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white border-0 hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 flex items-center gap-sm text-xs"
            aria-label="Submit AI request"
          >
            <span className="text-sm">✉️</span>
            <span className="whitespace-nowrap">Submit request</span>
          </Button>
        </div>

        {/* Right: Favorites filter */}
        <div className="flex items-center gap-sm">
          <Button
            variant={showFavoritesOnly ? 'primary' : 'secondary'}
            onClick={handleFavoritesClick}
            className="flex items-center gap-sm text-xs"
            aria-label="Go to favorites page"
          >
            <span className="text-sm">
              {showFavoritesOnly ? '★' : '☆'}
            </span>
            <span className="hidden sm:inline">
              My favorites
            </span>
          </Button>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden px-4 py-3 space-y-3">
        {/* Top Row: Menu, Title, Favorites */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="icon"
              onClick={onMenuToggle}
              aria-label="Toggle navigation menu"
              className="p-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
            
            <button
              onClick={handleHomeClick}
              className="text-lg font-semibold text-text-dark hover:text-blue-600 transition-colors duration-200 cursor-pointer truncate"
              aria-label="Go to home page"
            >
              go/marketingaihub
            </button>
          </div>

          <Button
            variant={showFavoritesOnly ? 'primary' : 'secondary'}
            onClick={handleFavoritesClick}
            className="flex items-center gap-1 text-xs px-3 py-2"
            aria-label="Go to favorites page"
          >
            <span className="text-sm">
              {showFavoritesOnly ? '★' : '☆'}
            </span>
          </Button>
        </div>

        {/* Bottom Row: Search and Submit Button */}
        <div className="flex gap-2">
          <div className="flex-1">
            <SearchBar
              placeholder="Search tools..."
              value={searchQuery}
              onChange={handleSearchChange}
              onSearchButtonClick={handleSearch}
              aria-label="Search tools and resources"
            />
          </div>
          
          <Button
            variant="primary"
            onClick={handleSubmitRequestClick}
            className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white border-0 hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 flex items-center gap-1 text-xs px-3 py-2 whitespace-nowrap"
            aria-label="Submit AI request"
          >
            <span className="text-sm">✉️</span>
            <span className="hidden xs:inline">Submit</span>
          </Button>
        </div>
      </div>
    </header>
  );
} 