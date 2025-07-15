import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { ContentProvider } from './contexts/ContentContext';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import HomePage from './components/features/HomePage';
import AllProductsPage from './components/features/AllProductsPage';
import EducationPage from './components/features/EducationPage';
import FavoritesPage from './components/features/FavoritesPage';

import AILaunchFeedPage from './components/features/AILaunchFeedPage';
import AIResearchFeedPage from './components/features/AIResearchFeedPage';
import AIRequestsIntakePage from './components/features/AIRequestsIntakePage';
import WhoWeArePage from './components/features/WhoWeArePage';
import ProductPage from './components/features/ProductPage';
import ArticlePage from './components/features/ArticlePage';
import ArticlesPage from './components/features/ArticlesPage';
import AIGlossaryPage from './components/features/AIGlossaryPage';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminAuth from './components/admin/AdminAuth';
import ComingSoon from './components/ComingSoon';
import productsData from './data/products.json';
import { Tool, ToolCategory, ToolStatus } from './types';
import './index.css';

// Define an interface for the product structure in products.json
interface Product {
  title: string;
  description: string;
  icon: string;
  link: string;
  goLink?: string;
  tech?: string;
  badge?: string;
  badgeType?: string;
  launchDate?: string; // Add this
  owner?: string;      // Add this
}

// Convert products.json format to Tool interface
const convertProductsToTools = (): Tool[] => {
  const tools: Tool[] = [];
  
  // Helper function to convert title to slug format
  const toSlug = (title: string): string => {
    let slug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-')     // Replace spaces with hyphens
      .replace(/-+/g, '-');     // Replace multiple hyphens with a single one
      
    // Handle special cases for consistent naming
    if (slug === 'messagecraft') {
      return 'messagecraft'; // Ensure consistent naming
    }
    if (slug === 'lfc-templates') {
      return 'lfc-templates'; // Ensure consistent naming
    }
    if (slug === 'audiencepond') {
      return 'audience-pond'; // Match the appContent.ts slug
    }
      
    return slug;
  };
  
  // Live Prototypes
  if (productsData.prototypes && productsData.prototypes.products) {
    productsData.prototypes.products.forEach((product: Product, index) => {
      // Generate a slug from the product title to match JSON filename convention
      const slug = toSlug(product.title);
      tools.push({
        id: slug, // Use the slug as the ID to match JSON files
        name: product.title,
        description: product.description,
        category: 'Live Prototypes' as ToolCategory,
        status: 'Active' as ToolStatus,
        icon: product.icon,
        techStack: product.tech ? product.tech.split(', ') : ['Unknown'],
        links: {
          primary: product.link,
          documentation: product.goLink || undefined
        },
        launchDate: product.launchDate,  // Add this
        owner: product.owner            // Add this
      });
    });
  }
  
  // Internal Infrastructure
  if (productsData.infrastructure && productsData.infrastructure.products) {
    productsData.infrastructure.products.forEach((product: Product, index) => {
      // Generate a slug from the product title
      const slug = toSlug(product.title);
      tools.push({
        id: slug, // Use the slug as the ID to match JSON files
        name: product.title,
        description: product.description,
        category: 'Internal Infrastructure' as ToolCategory,
        status: 'Active' as ToolStatus,
        icon: product.icon,
        techStack: product.tech ? product.tech.split(', ') : ['Unknown'],
        links: {
          primary: product.link,
          documentation: product.goLink || undefined
        },
        launchDate: product.launchDate,  // Add this
        owner: product.owner            // Add this
      });
    });
  }
  
  // Production Apps
  if (productsData.production && productsData.production.products) {
    productsData.production.products.forEach((product: Product, index) => {
      // Generate a slug from the product title
      const slug = toSlug(product.title);
      tools.push({
        id: slug, // Use the slug as the ID to match JSON files
        name: product.title,
        description: product.description,
        category: 'Production Apps' as ToolCategory,
        status: 'Active' as ToolStatus,
        icon: product.icon,
        techStack: product.tech ? product.tech.split(', ') : ['Unknown'],
        links: {
          primary: product.link,
          documentation: product.goLink || undefined
        },
        launchDate: product.launchDate,  // Add this
        owner: product.owner            // Add this
      });
    });
  }
  
  // AIDA-Supported Apps
  if (productsData.aida && productsData.aida.products) {
    productsData.aida.products.forEach((product: Product, index) => {
      // Generate a slug from the product title
      const slug = toSlug(product.title);
      tools.push({
        id: slug, // Use the slug as the ID to match JSON files
        name: product.title,
        description: product.description,
        category: 'AIDA-Supported Apps' as ToolCategory,
        status: 'Active' as ToolStatus,
        icon: product.icon,
        techStack: product.tech ? product.tech.split(', ') : ['Unknown'],
        links: {
          primary: product.link,
          documentation: product.goLink || undefined
        },
        launchDate: product.launchDate,  // Add this
        owner: product.owner            // Add this
      });
    });
  }
  
  console.log('Converted tools:', tools.map(t => t.id)); // Debug output
  return tools;
};

// Feature flag to control Coming Soon page
const SHOW_COMING_SOON = false; // Set to true to show Coming Soon page

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [tools] = useState<Tool[]>(convertProductsToTools());
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>();
  const [selectedStatus, setSelectedStatus] = useState<ToolStatus>();
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Show Coming Soon page if feature flag is enabled
  if (SHOW_COMING_SOON) {
    return <ComingSoon />;
  }

  // Get current view from location
  const getCurrentView = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path === '/tools') return 'products';
    if (path === '/favorites') return 'favorites';
    if (path === '/articles') return 'articles';
    if (path === '/ai-glossary') return 'ai-glossary';
    if (path === '/ai-research-feed') return 'ai-research-feed';
    if (path === '/ai-launch-feed') return 'ai-launch-feed';
    if (path === '/ai-requests-intake') return 'ai-requests-intake';
    if (path === '/who-we-are') return 'who-we-are';
    if (path === '/admin') return 'admin';
    return 'home';
  };

  const handleFavoriteToggle = (toolId: string) => {
    setFavorites(prev => 
      prev.includes(toolId) 
        ? prev.filter(id => id !== toolId)
        : [...prev, toolId]
    );
  };



  const handleCategorySelect = (category: string) => {
    console.log('Selected category:', category);
    // Navigate to tools page with category filter
    navigate('/tools');
    setSelectedCategory(category as ToolCategory);
  };

  const handleClearCategoryFilter = () => {
    setSelectedCategory(undefined);
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    
    if (!query) {
      setSearchQuery('');
      return;
    }
    
    // Set search query
    setSearchQuery(query);
    
    // Navigate to tools page
    navigate('/tools');
  };

  const handleNavigateToView = (view: 'home' | 'products' | 'favorites' | 'ai-research-feed' | 'ai-launch-feed' | 'ai-requests-intake' | 'who-we-are' | 'admin' | 'articles' | 'ai-glossary') => {
    const routeMap = {
      'home': '/',
      'products': '/tools',
      'favorites': '/favorites',
      'articles': '/articles',
      'ai-glossary': '/ai-glossary',
      'ai-research-feed': '/ai-research-feed',
      'ai-launch-feed': '/ai-launch-feed',
      'ai-requests-intake': '/ai-requests-intake',
      'who-we-are': '/who-we-are',
      'admin': '/admin'
    };
    navigate(routeMap[view]);
    
    // Clear category filter when navigating away from products page
    if (view !== 'products') {
      setSelectedCategory(undefined);
    }
  };

  const handleNavigateHome = () => {
    navigate('/');
    setSelectedCategory(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header at the very top */}
      <Header
        onSearch={handleSearch}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        showFavoritesOnly={showFavoritesOnly}
        onFavoritesToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
      />
      
      {/* Content area with sidebar and main content */}
      <div className="flex min-h-screen overflow-hidden">
        <Sidebar
          isOpen={sidebarOpen}
          selectedCategory={selectedCategory}
          selectedStatus={selectedStatus}
          onCategorySelect={setSelectedCategory}
          onStatusSelect={setSelectedStatus}
          onClose={() => setSidebarOpen(false)}
          onNavigateHome={handleNavigateHome}
          onNavigateToView={handleNavigateToView}
          currentView={getCurrentView()}
        />
        
        <main className="flex-1 p-6 sm:p-8 lg:p-12 xl:p-4 border-l border-t border-gray-200 rounded-xl max-w-none">
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  tools={tools}
                  favorites={favorites}
                  onFavoriteToggle={handleFavoriteToggle}
                  onCategorySelect={handleCategorySelect}
                />
              } 
            />
            <Route 
              path="/tools" 
              element={
                <AllProductsPage 
                  tools={tools}
                  favorites={favorites}
                  onFavoriteToggle={handleFavoriteToggle}
                  selectedCategory={selectedCategory}
                  onClearFilter={handleClearCategoryFilter}
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              } 
            />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/ai-launch-feed" element={<AILaunchFeedPage />} />
            <Route path="/ai-research-feed" element={<AIResearchFeedPage />} />
            <Route path="/ai-requests-intake" element={<AIRequestsIntakePage />} />
            <Route path="/who-we-are" element={<WhoWeArePage />} />
            <Route
              path="/favorites"
              element={
                <FavoritesPage
                  tools={tools}
                  favorites={favorites}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              }
            />
            <Route 
              path="/product/:productId" 
              element={<ProductPage tools={tools} />} 
            />
            <Route 
              path="/article/:articleId" 
              element={<ArticlePage />} 
            />
            <Route 
              path="/articles" 
              element={<ArticlesPage />} 
            />
            <Route 
              path="/ai-glossary" 
              element={<AIGlossaryPage />} 
            />
            <Route 
              path="/admin" 
              element={
                <AdminAuth onNavigateHome={handleNavigateHome}>
                  {isAdminAuthenticated ? (
                    <AdminDashboard onBack={() => setIsAdminAuthenticated(false)} />
                  ) : (
                    <div className="bg-white border border-gray-200 rounded-lg p-8">
                      <h2 className="text-3xl font-bold mb-6 text-gray-900">Admin Panel</h2>
                      <button
                        onClick={() => setIsAdminAuthenticated(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                      >
                        Access Admin Dashboard
                      </button>
                    </div>
                  )}
                </AdminAuth>
              } 
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <ContentProvider>
      <Router>
        <AppContent />
      </Router>
    </ContentProvider>
  );
}

export default App; 