import React, { useState, useEffect } from 'react';
import { fetchLanguages } from '../utils/api';

/**
 * Language selector component
 * Fetches supported languages from the API and displays them in a dropdown
 * 
 * @param {Object} props - Component props
 * @param {string} props.value - Currently selected language code
 * @param {function} props.onChange - Function to call when selection changes
 * @param {boolean} props.disabled - Whether the selector is disabled
 */
const LanguageSelector = ({ value, onChange, disabled = false }) => {
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter out languages that should not be available in the UI
  // Note: Per the reference/scout-api-documentation.md, German, Italian, and Dutch are filtered out
  const filteredLanguages = languages.filter(lang => {
    const excludedLanguages = ['de-de', 'it-it', 'nl-nl'];
    return !excludedLanguages.includes(lang.code.toLowerCase());
  });
  
  // Fetch languages from the API on component mount
  useEffect(() => {
    const loadLanguages = async () => {
      try {
        setLoading(true);
        const languageData = await fetchLanguages();
        setLanguages(languageData);
        setLoading(false);
        
        // If no language is selected and we have options, select the first one
        if (!value && languageData.length > 0) {
          const validLanguage = languageData.find(lang => 
            lang.code.toLowerCase() !== 'de-de' && 
            lang.code.toLowerCase() !== 'it-it' && 
            lang.code.toLowerCase() !== 'nl-nl'
          );
          if (validLanguage && onChange) {
            onChange(validLanguage.code);
          }
        }
      } catch (err) {
        setError(err.message || 'Failed to load languages');
        setLoading(false);
      }
    };
    
    loadLanguages();
  }, [value, onChange]);
  
  return (
    <div className="relative">
      {loading ? (
        <div className="h-10 bg-white/10 animate-pulse rounded-lg w-full" />
      ) : error ? (
        <div className="text-red-500 text-sm">{error}</div>
      ) : (
        <select
          id="language-select"
          value={value || ''}
          onChange={(e) => onChange && onChange(e.target.value)}
          disabled={disabled}
          className="w-full bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent py-2 px-3 appearance-none cursor-pointer pr-12"
        >
          {filteredLanguages.length === 0 && (
            <option value="" disabled>No languages available</option>
          )}
          
          {filteredLanguages.map((language) => (
            <option key={language.code} value={language.code}>
              {language.flag} {language.name}
            </option>
          ))}
        </select>
      )}
      
      {/* Custom dropdown arrow */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white/70" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
};

export default LanguageSelector; 