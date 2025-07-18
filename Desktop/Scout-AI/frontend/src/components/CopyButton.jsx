import React, { useState } from 'react';

/**
 * Copy button component with visual feedback states
 * Transitions between disabled → active → success states with animations
 * 
 * @param {Object} props - Component props
 * @param {string} props.text - Text to copy
 * @param {boolean} props.disabled - Whether the button is disabled
 */
const CopyButton = ({ text, disabled = false }) => {
  // Button states: 'inactive', 'active', 'success'
  const [buttonState, setButtonState] = useState(disabled ? 'inactive' : 'active');
  
  /**
   * Handle the copy button click
   * Copies the text to clipboard and shows success feedback
   */
  const handleCopy = async () => {
    if (disabled || !text || buttonState === 'success') {
      return;
    }
    
    try {
      await navigator.clipboard.writeText(text);
      setButtonState('success');
      
      // Reset to active state after 2 seconds
      setTimeout(() => {
        setButtonState('active');
      }, 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };
  
  // Update button state when disabled prop changes
  React.useEffect(() => {
    setButtonState(disabled ? 'inactive' : 'active');
  }, [disabled]);
  
  // Button text and styles based on current state
  const buttonProps = {
    inactive: {
      text: 'Copy',
      className: 'bg-white/10 text-white/50 cursor-not-allowed',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
        </svg>
      )
    },
    active: {
      text: 'Copy',
      className: 'bg-white/10 hover:bg-white/20 text-white transition',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    success: {
      text: 'Copied!',
      className: 'bg-green-500 text-white',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    }
  };
  
  const currentProps = buttonProps[buttonState];
  
  return (
    <button
      onClick={handleCopy}
      disabled={disabled || buttonState === 'inactive'}
      className={`flex items-center text-sm px-4 py-2 rounded-lg ${currentProps.className}`}
    >
      {currentProps.icon}
      {currentProps.text}
    </button>
  );
};

export default CopyButton; 