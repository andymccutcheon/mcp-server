import React, { useState } from 'react';

export default function AIRequestsIntakePage() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Handle iframe load event
  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Submit New Request</h1>
        <p className="text-lg text-gray-600">
          Submit requests for new AI tools, report issues, or propose improvements to existing features.
        </p>
      </div>

      {/* Embedded Google Form */}
      <div className="bg-white border border-gray-200 rounded-lg p-0 md:p-0 overflow-hidden">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-600">Loading form...</p>
          </div>
        )}
        
        {/* Using the exact iframe HTML provided, with proper TypeScript typing */}
        <iframe 
          src="https://docs.google.com/forms/d/e/1FAIpQLSdbaTquwrfA2G9JBy8PNZBNmilPpBPbXBFRbLcS5C-wh-dItQ/viewform?embedded=true" 
          style={{ 
            display: isLoading ? 'none' : 'block',
            maxWidth: '100%',
            margin: 0,
            border: 'none',
            width: '900px',
            height: '1121px'
          }}
          onLoad={handleIframeLoad}
          title="Marketing AI Hub Request Form"
        >
          Loading…
        </iframe>
      </div>
    </div>
  );
} 