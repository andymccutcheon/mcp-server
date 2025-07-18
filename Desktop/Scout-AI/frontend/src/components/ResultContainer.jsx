import React, { useState, useEffect } from 'react';

const ResultContainer = ({ 
  isLoading, 
  result, 
  statusMessage, 
  error 
}) => {
  const [qualityEnabled, setQualityEnabled] = useState(false);
  const [copyButtonText, setCopyButtonText] = useState('Copy');
  const [showQualityOverlay, setShowQualityOverlay] = useState(false);

  // Enable quality button when validation data is available
  useEffect(() => {
    if (result?.validation && !isLoading) {
      setQualityEnabled(true);
    } else {
      setQualityEnabled(false);
    }
  }, [result?.validation, isLoading]);

  const handleCopy = async () => {
    const content = result?.content;
    if (content) {
      try {
        await navigator.clipboard.writeText(content);
        setCopyButtonText('Copied!');
        setTimeout(() => {
          setCopyButtonText('Copy');
        }, 2000);
      } catch (err) {
        console.error('Could not copy text: ', err);
        alert('Failed to copy to clipboard');
      }
    }
  };

  const toggleQualityOverlay = () => {
    console.log('Quality button clicked, enabled:', qualityEnabled);
    if (qualityEnabled) {
      setShowQualityOverlay(!showQualityOverlay);
      if (!showQualityOverlay) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  };

  const closeQualityOverlay = () => {
    setShowQualityOverlay(false);
    document.body.style.overflow = '';
  };

  // Handle ESC key
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape' && showQualityOverlay) {
        closeQualityOverlay();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = ''; // Cleanup on unmount
    };
  }, [showQualityOverlay]);

  // Parse localization checklist into JSX - with error handling
  const renderLocalizationChecklist = (checklist) => {
    try {
      if (!checklist) {
        return <div className="text-gray-400">No localization examples available</div>;
      }

      if (Array.isArray(checklist)) {
        return checklist.map((item, index) => {
          // Parse the format: "Original: 'text' → Localized: 'text' (Guide reference)"
          const match = item.match(/Original:\s*'([^']+)'\s*→\s*Localized:\s*'([^']+)'\s*\(([^)]+)\)/);
          
          if (match) {
            const [, original, localized, guide] = match;
            return (
              <div key={index} className="border-b border-gray-700 pb-3 mb-3">
                <div className="font-medium text-white mb-2">{original}</div>
                <div className="text-gray-300 mb-1">→ {localized}</div>
                <div className="text-gray-400 text-sm">{guide}</div>
              </div>
            );
          } else {
            return (
              <div key={index} className="border-b border-gray-700 pb-3 mb-3">
                <div className="text-gray-300">{item}</div>
              </div>
            );
          }
        });
      } else if (typeof checklist === 'string') {
        const entries = checklist.split('\n\n').filter(entry => entry.trim());
        return entries.map((entry, index) => {
          const lines = entry.split('\n');
          const originalLine = lines.find(line => line.includes('Original term'));
          const localizedLine = lines.find(line => line.includes('Localized result'));
          const guideLine = lines.find(line => line.includes('Guide reference'));
          
          const original = originalLine ? originalLine.split(': ')[1]?.replace(/"/g, '') : '';
          const localized = localizedLine ? localizedLine.split(': ')[1]?.replace(/"/g, '') : '';
          const guide = guideLine ? guideLine.split(': ')[1] : '';
          
          return (
            <div key={index} className="border-b border-gray-700 pb-3 mb-3">
              <div className="font-medium text-white mb-2">{original}</div>
              <div className="text-gray-300 mb-1">→ {localized}</div>
              <div className="text-gray-400 text-sm">{guide}</div>
            </div>
          );
        });
      }
      
      return <div className="text-gray-400">No localization examples available</div>;
    } catch (error) {
      console.error('Error parsing localization checklist:', error);
      return <div className="text-red-400">Error parsing localization data</div>;
    }
  };

  // Parse style validation into JSX - with error handling
  const renderStyleValidation = (validation) => {
    try {
      if (!validation) {
        return <div className="text-gray-400">No style validation available</div>;
      }
      
      // Handle both array and string formats
      let items;
      if (Array.isArray(validation)) {
        // New format: array of strings
        items = validation.filter(item => item.trim() && !item.includes('Based on'));
      } else {
        // Old format: string separated by newlines
        items = validation.split('\n').filter(item => item.trim() && !item.includes('Based on'));
      }
      
      return items.map((item, index) => (
        <div key={index} className="flex items-center gap-3 py-1">
          <span className="text-green-400">✓</span>
          <span className="text-gray-300">{item.trim()}</span>
        </div>
      ));
    } catch (error) {
      console.error('Error parsing style validation:', error);
      return <div className="text-red-400">Error parsing style validation data</div>;
    }
  };

  const hasContent = result?.content;

  const copyButtonClass = copyButtonText === 'Copied!' 
    ? "px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded"
    : `px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded ${
        hasContent && !isLoading ? 'hover:shadow-xl' : 'opacity-50 cursor-not-allowed'
      }`;

  const qualityButtonClass = `px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 relative rounded ${
    qualityEnabled ? 'hover:shadow-xl' : 'opacity-50 cursor-not-allowed'
  }`;

  return (
    <>
      <div className="glass-container rounded shadow-2xl ring-1 ring-gray-200 p-2 overflow-hidden flex flex-col justify-start" style={{width: '100%'}}>
        {/* Header Section with Background */}
        <div className="containerHeader p-6 pb-5 border-gray-100 flex flex-col h-[200px]">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2 flex items-center gap-3">
              <div className="icon-container w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
              </div>
              Localized Content
            </h2>
          </div>
          
          <div className="flex items-center justify-between w-full mt-auto pt-12">
            <div className="relative">
              <button 
                onClick={toggleQualityOverlay}
                className={qualityButtonClass}
                style={{
                  height: '44px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }} 
                disabled={!qualityEnabled}
              >
                <span className="flex items-center gap-2">
                  <span className="text-sm">🛡️</span>
                  <span className="text-white">Quality Validation Report</span>
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                       style={{ transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path>
                  </svg>
                </span>
                {qualityEnabled && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                )}
              </button>
            </div>
            
            <button 
              onClick={handleCopy}
              className={copyButtonClass}
              style={{
                height: '44px',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }} 
              disabled={!hasContent || isLoading}
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
                <span className="text-white">{copyButtonText}</span>
              </span>
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="w-full h-full flex flex-col justify-start">
            <div 
              id="resultContainer" 
              className="w-full rounded p-4 text-gray-300" 
              style={{
                minHeight: '400px', 
                resize: 'vertical', 
                overflowY: 'auto',
                background: 'rgba(30, 41, 59, 0.7)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
              }}
            >
              {isLoading && (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  <span className="ml-3 text-gray-300">{statusMessage || 'Processing...'}</span>
                </div>
              )}
              
              {error && (
                <div className="text-red-400">
                  Error: {error}
                </div>
              )}
              
              {result?.content && !isLoading && (
                <div className="whitespace-pre-wrap">
                  {result.content}
                </div>
              )}
              
              {!isLoading && !error && !result?.content && (
                <div className="text-gray-500 text-center">
                  Localized content will appear here
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quality Validation Overlay */}
      {showQualityOverlay && (
        <div
          className="modal-overlay fixed inset-0 z-50 items-center justify-center flex backdrop-blur-sm"
          onClick={closeQualityOverlay}
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
        >
          <div
            className="modal-content bg-[#0f172a] border border-[rgba(59,130,246,0.3)] rounded shadow-2xl w-full max-w-3xl mx-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{ 
              backgroundColor: 'rgba(11, 18, 32, 0.98)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <div className="flex justify-between items-center p-4 border-b border-[rgba(59,130,246,0.2)]">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-green-400">🛡️</span>
                Quality Validation Report
              </h2>
              <button
                onClick={closeQualityOverlay}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto w-full">
              {result?.validation ? (
                <div className="space-y-6">
                  {/* Section 1: Locale Verification */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-blue-400">📋</span>
                      Locale Verification
                    </h3>
                    <div className="space-y-4">
                      {renderLocalizationChecklist(result.validation.localizationChecklist)}
                    </div>
                  </div>
                  
                  {/* Section 2: Square Global Style & Tone Validation */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-purple-400">✅</span>
                      Voice & Tone Guide
                    </h3>
                    <div className="space-y-2">
                      {renderStyleValidation(result.validation.styleValidation)}
                    </div>
                  </div>
                  
                  {/* Section 3: Final Summary */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-orange-400">💡</span>
                      Localization Guide
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {result.validation.finalRationale || 'No rationale available'}
                    </p>
                  </div>
                  
                  {/* Market confirmation */}
                  <div className="border-t border-gray-700 pt-4 mt-4">
                    <p className="text-sm text-gray-400">✅ Target market confirmed</p>
                  </div>
                </div>
              ) : (
                <div className="text-gray-400">No validation data available</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ResultContainer; 