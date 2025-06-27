import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { ContentProvider } from './contexts/ContentContext';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import HomePage from './components/features/HomePage';
import AllProductsPage from './components/features/AllProductsPage';
import EducationPage from './components/features/EducationPage';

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
import { mockTools } from './data/mockData';
import { Tool, ToolCategory, ToolStatus } from './types';
import './index.css';

// Feature flag to control Coming Soon page
const SHOW_COMING_SOON = false; // Set to true to show Coming Soon page

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [tools] = useState<Tool[]>(mockTools || []);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>();
  const [selectedStatus, setSelectedStatus] = useState<ToolStatus>();

  // Show Coming Soon page if feature flag is enabled
  if (SHOW_COMING_SOON) {
    return <ComingSoon />;
  }

  // Get current view from location
  const getCurrentView = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path === '/tools') return 'products';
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
    // TODO: Implement search functionality
  };

  const handleNavigateToView = (view: 'home' | 'products' | 'ai-research-feed' | 'ai-launch-feed' | 'ai-requests-intake' | 'who-we-are' | 'admin' | 'articles' | 'ai-glossary') => {
    const routeMap = {
      'home': '/',
      'products': '/tools',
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
        
        <main className="flex-1 p-3 sm:p-4 lg:p-6 border-l border-t border-gray-200 rounded-xl">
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
                />
              } 
            />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/ai-launch-feed" element={<AILaunchFeedPage />} />
            <Route path="/ai-research-feed" element={<AIResearchFeedPage />} />
            <Route path="/ai-requests-intake" element={<AIRequestsIntakePage />} />
            <Route path="/who-we-are" element={<WhoWeArePage />} />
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