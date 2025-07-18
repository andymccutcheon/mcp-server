import { useState, useCallback } from 'react';
import { streamLocalization } from '../utils/api';

/**
 * Custom hook for streaming localization
 * Manages state and API calls for the streaming chat functionality
 * 
 * @returns {Object} Hook state and methods
 */
const useStreamingChat = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [streamContent, setStreamContent] = useState('');
  const [validationData, setValidationData] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  
  // Status messages to display during processing
  const statusMessages = [
    'Processing your request...',
    'Analyzing content structure...',
    'Translating to target language...',
    'Applying localization guidelines...',
    'Finalizing translation...'
  ];
  
  /**
   * Start a status message rotation for user feedback during processing
   */
  const startStatusRotation = useCallback(() => {
    let index = 0;
    setStatusMessage(statusMessages[0]);
    
    const intervalId = setInterval(() => {
      index = (index + 1) % statusMessages.length;
      setStatusMessage(statusMessages[index]);
    }, 3000);
    
    return intervalId;
  }, []);
  
  /**
   * Process localization for the given text
   * 
   * @param {string} text - Text to localize
   * @param {string} targetLanguage - Target language code
   * @returns {Promise<Object>} - Localization result
   */
  const processLocalization = useCallback(async (text, targetLanguage) => {
    if (!text || !targetLanguage) {
      setError('Please provide both text and target language');
      return null;
    }
    
    try {
      setIsLoading(true);
      setError(null);
      setStreamContent('');
      setValidationData(null);
      
      // Start rotating status messages
      const statusInterval = startStatusRotation();
      
      // Stream localization
      await streamLocalization(
        text,
        targetLanguage,
        (data) => {
          // Handle content chunks
          if (data.content) {
            setStreamContent(current => current + data.content);
          }
          
          // Handle validation data
          if (data.validation) {
            setValidationData(data.validation);
          }
          
          // Handle error messages
          if (data.error) {
            setError(data.error);
          }
        },
        () => {
          // On complete
          setIsLoading(false);
          clearInterval(statusInterval);
          setStatusMessage('');
        },
        (error) => {
          // On error
          setError(error.message || 'An error occurred during localization');
          setIsLoading(false);
          clearInterval(statusInterval);
          setStatusMessage('');
        }
      );
      
      return {
        content: streamContent,
        validation: validationData
      };
    } catch (err) {
      setError(err.message || 'Failed to process localization');
      setIsLoading(false);
      return null;
    }
  }, [startStatusRotation, streamContent, validationData]);
  
  return {
    isLoading,
    error,
    streamContent,
    validationData,
    statusMessage,
    processLocalization,
  };
};

export default useStreamingChat; 