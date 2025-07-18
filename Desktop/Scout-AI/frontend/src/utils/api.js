/**
 * Scout AI API utilities
 * Handles communication with the Flask backend
 */

/**
 * Fetches the list of supported languages
 * @returns {Promise<Array>} - List of language objects with code, name, flag, and locale properties
 */
export const fetchLanguages = async () => {
  try {
    const response = await fetch('/api/languages');
    
    if (!response.ok) {
      throw new Error(`Failed to fetch languages: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching languages:', error);
    throw error;
  }
};

/**
 * Localizes text content with streaming updates
 * @param {string} message - Source text to localize
 * @param {string} targetLanguage - Target language code (e.g. 'es-us')
 * @param {function} onChunk - Callback function for handling streamed chunks
 * @param {function} onComplete - Callback function when stream completes
 * @param {function} onError - Callback function for error handling
 */
export const streamLocalization = async (
  message,
  targetLanguage,
  onChunk,
  onComplete,
  onError
) => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        target_language: targetLanguage,
        locale: targetLanguage,
        streaming: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    // Handle server-sent events
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) {
        onComplete();
        break;
      }
      
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      
      for (const line of lines) {
        if (line.trim() === '') continue;
        if (!line.startsWith('data:')) continue;
        
        try {
          const data = JSON.parse(line.slice(5).trim());
          onChunk(data);
        } catch (e) {
          console.error('Error parsing SSE data:', e, line);
        }
      }
    }
  } catch (error) {
    console.error('Localization error:', error);
    onError(error);
  }
};

/**
 * Non-streaming version of the localization API
 * @param {string} message - Source text to localize
 * @param {string} targetLanguage - Target language code (e.g. 'es-us')
 * @returns {Promise<Object>} - The localization result
 */
export const localizeContent = async (message, targetLanguage) => {
  try {
    const response = await fetch('/api/chat-sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        target_language: targetLanguage,
        locale: targetLanguage,
        streaming: false,
      }),
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Localization error:', error);
    throw error;
  }
};

/**
 * Verifies the OpenAI Assistant configuration
 * @returns {Promise<Object>} - Assistant verification result
 */
export const verifyAssistant = async () => {
  try {
    const response = await fetch('/api/verify-assistant');
    
    if (!response.ok) {
      throw new Error(`Failed to verify assistant: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Assistant verification error:', error);
    throw error;
  }
};

/**
 * Check API health
 * @returns {Promise<Object>} - Health status object
 */
export const checkHealth = async () => {
  try {
    const response = await fetch('/health');
    
    if (!response.ok) {
      throw new Error(`Health check failed: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
}; 