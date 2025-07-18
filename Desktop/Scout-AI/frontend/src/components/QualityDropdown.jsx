import React, { useState, useEffect, useRef } from 'react';

/**
 * Quality Dropdown component
 * Displays validation and quality information about the localization
 * 
 * @param {Object} props - Component props
 * @param {Object} props.validationData - Validation data from the API
 * @param {boolean} props.disabled - Whether the component is disabled
 */
const QualityDropdown = ({ validationData, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  // Close the dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  
  /**
   * Toggle the dropdown visibility
   */
  const toggleDropdown = () => {
    if (disabled || !validationData) return;
    setIsOpen(!isOpen);
  };
  
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        id="qualityDropdown"
        onClick={toggleDropdown}
        disabled={disabled || !validationData}
        className={`flex items-center text-sm px-4 py-2 rounded-lg ${
          disabled || !validationData 
            ? 'bg-white/10 text-white/50 cursor-not-allowed' 
            : 'bg-purple-500 hover:bg-purple-600 text-white transition'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>View Quality Report</span>
      </button>
      
      {isOpen && validationData && (
        <div 
          id="qualityDropdownContent"
          className="absolute right-0 mt-2 w-96 max-w-[80vw] bg-white/5 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl z-10"
        >
          <div className="max-h-[60vh] overflow-y-auto p-4">
            {/* Validation Data Sections */}
            <div className="space-y-6">
              {/* Locale Verification Section */}
              {validationData.localizationChecklist && (
                <div>
                  <h3 className="text-lg font-medium text-blue-400 mb-2">Locale Verification</h3>
                  <ul className="space-y-2">
                    {validationData.localizationChecklist.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-400 mr-2">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Style Validation Section */}
              {validationData.styleValidation && (
                <div>
                  <h3 className="text-lg font-medium text-blue-400 mb-2">Voice & Tone</h3>
                  <ul className="space-y-2">
                    {validationData.styleValidation.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-400 mr-2">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Final Rationale Section */}
              {validationData.finalRationale && (
                <div>
                  <h3 className="text-lg font-medium text-blue-400 mb-2">Localization Guide</h3>
                  <p className="text-gray-200">{validationData.finalRationale}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualityDropdown; 