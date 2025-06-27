import React, { useState, useEffect } from 'react';

interface AdminAuthProps {
  children: React.ReactNode;
  onNavigateHome?: () => void;
}

const AdminAuth: React.FC<AdminAuthProps> = ({ children, onNavigateHome }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check if already authenticated on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('admin_authenticated');
    const authTime = localStorage.getItem('admin_auth_time');
    
    if (authStatus === 'true' && authTime) {
      const authDate = new Date(authTime);
      const now = new Date();
      const hoursDiff = (now.getTime() - authDate.getTime()) / (1000 * 60 * 60);
      
      // Session expires after 24 hours
      if (hoursDiff < 24) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('admin_authenticated');
        localStorage.removeItem('admin_auth_time');
      }
    }
    
    setIsLoading(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password === 'woosah') {
      setIsAuthenticated(true);
      localStorage.setItem('admin_authenticated', 'true');
      localStorage.setItem('admin_auth_time', new Date().toISOString());
      setPassword('');
    } else {
      setError('Invalid password. Please try again.');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_authenticated');
    localStorage.removeItem('admin_auth_time');
    
    // Navigate back to home
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      // Fallback: redirect to home via URL
      window.history.pushState({}, '', '/');
      window.location.reload();
    }
  };

  const handleBackToSite = () => {
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      // Fallback: redirect to home via URL
      window.history.pushState({}, '', '/');
      window.location.reload();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-color flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg-color flex items-center justify-center p-lg">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg border border-square-gray-light p-xl">
          <div className="text-center mb-lg">
            <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-md">
              <span className="text-2xl">🔒</span>
            </div>
            <h1 className="text-2xl font-bold text-text-dark mb-sm">Admin Access</h1>
            <p className="text-square-gray-dark">
              Enter the password to access the admin panel
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-md">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-dark mb-sm">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-md py-sm border border-square-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                placeholder="Enter admin password"
                required
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-md p-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-brand-blue text-white py-sm px-md rounded-md hover:bg-brand-blue-dark transition-colors duration-200 font-medium"
            >
              Access Admin Panel
            </button>
          </form>

          <div className="mt-lg pt-lg border-t border-square-gray-light">
            <button
              onClick={handleBackToSite}
              className="w-full text-square-gray-dark hover:text-text-dark transition-colors duration-200 text-sm"
            >
              ← Back to Marketing Hub
            </button>
            <p className="text-xs text-square-gray-dark text-center mt-sm">
              Sessions expire after 24 hours for security
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Logout button */}
      <div className="absolute top-lg right-lg z-50">
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-sm py-xs rounded-md text-sm hover:bg-red-700 transition-colors duration-200 flex items-center gap-xs"
        >
          <span>🚪</span>
          Logout
        </button>
      </div>
      {children}
    </div>
  );
};

export default AdminAuth; 