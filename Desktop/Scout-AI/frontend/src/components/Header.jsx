import React, { useState } from 'react';

/**
 * Application header component
 * Displays the title, navigation links, and modal overlays when needed
 */
const Header = () => {
  const [showInfoOverlay, setShowInfoOverlay] = useState(false);
  const [showQuickStartOverlay, setShowQuickStartOverlay] = useState(false);
  
  /**
   * Toggle the info overlay visibility
   */
  const toggleInfoOverlay = () => {
    setShowInfoOverlay(!showInfoOverlay);
    setShowQuickStartOverlay(false);
  };
  
  /**
   * Toggle the quick start overlay visibility
   */
  const toggleQuickStartOverlay = () => {
    setShowQuickStartOverlay(!showQuickStartOverlay);
    setShowInfoOverlay(false);
  };
  
  /**
   * Close all overlays
   */
  const closeAllOverlays = () => {
    setShowInfoOverlay(false);
    setShowQuickStartOverlay(false);
  };
  
  return (
    <>
      <header className="headerContainer text-center py-8 mx-auto">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to Scout 🌏
        </h1>
        <p className="text-md text-white mb-1 pt-4">Scout is an AI-powered localization tool built for Square's marketing team. It helps you quickly adapt content for international audiences with translations that are brand-aligned, culturally relevant, and prepared for final stakeholder review before publishing.</p>
        
        {/* Navigation Links */}
        <p className="text-md text-cyan mb-1 pt-4">
          <button
            onClick={toggleQuickStartOverlay}
            className="text-link text-cyan-300 hover:text-cyan-200 font-medium"
            style={{ transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
          >
            Quick Start Guide
          </button>
          <span className="text-white">{' — '}</span>
          <button
            onClick={toggleInfoOverlay}
            className="text-link text-cyan-300 hover:text-cyan-200 font-medium"
            style={{ transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
          >
            How Scout works
          </button>
        </p>
      </header>
      
      {/* Info Overlay */}
      {showInfoOverlay && (
        <div
          className="modal-overlay fixed inset-0 z-50 items-center justify-center flex backdrop-blur-sm"
          onClick={closeAllOverlays}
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
              <h2 className="text-xl font-bold text-white">How Scout Works</h2>
              <button
                onClick={closeAllOverlays}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto w-full">
              <div className="space-y-6">
                <div>
                  <p className="text-gray-300">
                    Scout is grounded in real, high-quality data. To build the localization guidance it uses, we paired Square's existing Localization Guidelines with a large-scale analysis of over 3,400 marketing assets from 10 global markets—including 2,800+ Townsquare articles and 600+ web pages. This analysis surfaced consistent language patterns, tone preferences, and culturally relevant terms actually used in the field.
                  </p>
                  <p className="text-gray-300 mt-4">
                    Scout uses these insights—combined with formal localization standards—to produce accurate, context-aware content. Each locale-specific guide informs how Scout localizes your text, with special attention to tone, terminology, and market context. It also returns a transparent checklist and rationale with every output, so you can see exactly how decisions were made.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Fun Facts about how Scout was trained:</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>🇦🇺 Australian English: 1,373 Townsquare articles</li>
                    <li>🇪🇸 Catalan: 603 web pages + 102 Townsquare articles</li>
                    <li>🇫🇷 French (France): 254 Townsquare articles</li>
                    <li>🇨🇦 Canadian French: 200 Townsquare articles</li>
                    <li>🇯🇵 Japanese: 200 Townsquare articles</li>
                    <li>🇨🇦 Canadian English: 199 Townsquare articles</li>
                    <li>🇺🇸 US Spanish: 199 Townsquare articles</li>
                    <li>🇮🇪 Irish English: 174 Townsquare articles</li>
                    <li>🇪🇸 Spanish (Spain): 135 Townsquare articles</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">🔍 What We Found in the Data</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>🇨🇦 Canadian English: Uses "colour" 10× more than "color"</li>
                    <li>🇪🇸 Spanish (Spain): "Contactless" appears 77 times—strong adoption</li>
                    <li>🇯🇵 Japanese: "個人事業主" (individual business owners) is a key audience</li>
                    <li>🇫🇷 French (France): Restaurant content dominates—571 mentions</li>
                    <li>🇦🇺 Australian English: Coffee culture is huge—903 mentions across content!</li>
                  </ul>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <p className="text-sm text-gray-400">Knowledge Base Documents: <a href="https://drive.google.com/drive/folders/1hKQR7zl0OebsM0NbDRAEsOBtEXjQodtI" target="_blank" className="text-blue-400 hover:text-blue-300 transition-colors">go/scoutAiDocs</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Quick Start Overlay */}
      {showQuickStartOverlay && (
        <div
          className="modal-overlay fixed inset-0 z-50 items-center justify-center flex backdrop-blur-sm"
          onClick={closeAllOverlays}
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
                <span className="text-cyan-400">🧭</span>
                Scout AI: Quick-Start User Guide
              </h2>
              <button
                onClick={closeAllOverlays}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div id="quickStartGuideContent" className="p-6 max-h-[70vh] overflow-y-auto w-full">
              <div className="space-y-6">
                <div>
                  <p className="text-gray-300">
                    Your fast path to brand-aligned localization
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="text-cyan-400">💡</span>
                    How to Use Scout
                  </h3>
                  <ol className="space-y-4 text-gray-300 list-decimal pl-5">
                    <li>Start with your original English-language content.
                      <p className="text-gray-400 text-sm mt-1">Example: Email copy, landing page text, product announcement, etc.</p>
                    </li>
                    <li>Open Scout and paste your content into the Source Text field.</li>
                    <li>Select your target locale (e.g. 🇫🇷 Fr-Fr).
                      <p className="text-gray-400 text-sm mt-1">Note: Scout supports one locale at a time.</p>
                    </li>
                    <li>Click "Localize Content" to generate a high-quality, brand-aligned translation.</li>
                    <li>Review the output.
                      <p className="text-gray-400 text-sm mt-1">Scout provides:</p>
                      <ul className="list-disc pl-6 space-y-1 mt-2">
                        <li>Translated copy</li>
                        <li>An example-driven checklist (how key phrases were localized)</li>
                        <li>A validation checklist (brand voice, legal, grammar, etc.)</li>
                        <li>A final rationale (why this version is ready for review)</li>
                      </ul>
                    </li>
                  </ol>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="text-amber-400">⚠️</span>
                    Guardrails to Keep in Mind
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2">
                      <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-amber-400/20 text-amber-300">1</div>
                      <div>
                        <span className="font-medium text-amber-200">Scout is a first pass, not a final publish.</span>
                        <p className="text-gray-400 mt-1">Always adhere to proper reivew and approval processes for content</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-amber-400/20 text-amber-300">2</div>
                      <div>
                        <span className="font-medium text-amber-200">Only one locale at a time is supported.</span>
                        <p className="text-gray-400 mt-1">If you need multiple languages, repeat the process per locale.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-amber-400/20 text-amber-300">3</div>
                      <div>
                        <span className="font-medium text-amber-200">Avoid pasting heavily formatted content.</span>
                        <p className="text-gray-400 mt-1">Scout works best with clean, plain text.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header; 