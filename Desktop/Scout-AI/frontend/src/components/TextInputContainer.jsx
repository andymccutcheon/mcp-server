import React, { useEffect, useState } from 'react';

const TextInputContainer = ({ 
  sourceText, 
  setSourceText, 
  targetLanguage, 
  setTargetLanguage, 
  isLoading, 
  onLocalize 
}) => {
  const [languages, setLanguages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedLocale, setSelectedLocale] = useState('');

  // Load languages on component mount
  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = async () => {
    try {
      const response = await fetch('/api/languages');
      if (!response.ok) {
        console.error('Failed to fetch languages:', response.status, response.statusText);
        return;
      }
      
      const languages = await response.json();
      // Filter out German, Italian and Dutch
      const filteredLanguages = languages.filter(lang => {
        return !['de-de', 'it-it', 'nl-nl'].includes(lang.code);
      });
      
      setLanguages(filteredLanguages);
    } catch (error) {
      console.error('Error loading languages:', error);
    }
  };

  const handleLanguageChange = (e) => {
    const selectedValue = e.target.value;
    const selectedOption = e.target.options[e.target.selectedIndex];
    const locale = selectedOption.getAttribute('data-locale') || selectedValue;
    
    setTargetLanguage(selectedValue);
    setSelectedLocale(locale);
    
    console.log('Language changed:', { value: selectedValue, locale: locale });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!sourceText.trim()) {
      alert('Please enter some text to localize.');
      return;
    }
    
    if (!targetLanguage) {
      alert('Please select a target language.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onLocalize(sourceText, targetLanguage, selectedLocale);
    } catch (error) {
      console.error('Localization failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-container rounded shadow-2xl ring-1 ring-gray-200 p-2 overflow-hidden flex flex-col justify-between" style={{width: '100%'}}>
      {/* Header Section with Background */}
      <div className="containerHeader p-6 pb-5 border-gray-100 flex flex-col h-[200px]">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2 flex items-center gap-3">
            <div className="icon-container w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
            </div>
            Source Text
          </h2>
        </div>
        
        {/* Target Language Selection */}
        <div className="mt-auto">
          <label htmlFor="language-select" className="block pt-4 text-md font-medium text-gray-700 mb-2">
            Target Locale
          </label>
          <div className="relative">
            <select 
              id="language-select" 
              value={targetLanguage} 
              onChange={handleLanguageChange}
              className="w-full border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all duration-200 appearance-none pr-10 py-4 pl-4"
            >
              <option value="">Select target language...</option>
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} data-locale={lang.locale || lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="pt-2 px-6 pb-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <textarea 
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Enter text to localize..." 
              className="w-full border border-gray-300 rounded bg-white p-4" 
              style={{minHeight: '400px', resize: 'vertical', overflowY: 'auto'}}
            />
          </div>
          
          <div className="flex justify-end">
            <button 
              type="submit" 
              disabled={isSubmitting || !sourceText.trim() || !targetLanguage}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded"
              style={{ 
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isSubmitting ? 'scale(0.98)' : 'scale(1)'
              }}
            >
              <span className="flex items-center gap-2">
                <span>Localize Content</span>
                {isSubmitting && (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded animate-spin"></div>
                )}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TextInputContainer; 