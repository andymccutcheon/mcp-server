import React, { useState } from 'react';
import Header from './components/Header';
import TextInputContainer from './components/TextInputContainer';
import ResultContainer from './components/ResultContainer';

const App = () => {
  // State for the localization content and process
  const [sourceText, setSourceText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  // Array of engaging status messages
  const statusMessages = [
    "Taking a look at the content...",
    "Consulting localization guidelines...", 
    "Analyzing cultural context...",
    "Checking brand voice alignment...",
    "Reviewing regional preferences...",
    "Making necessary adjustments...",
    "Finalizing recommendations...",
    "Preparing quality validation...",
    "Almost ready..."
  ];

  // Handle localization submission with streaming
  const handleLocalize = async (text, language, locale) => {
    console.log('Starting localization...', { 
      text: text.substring(0, 50) + '...', 
      language, 
      locale 
    });
    
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    let currentMessageIndex = 0;
    let isProcessing = true;
    
    // Function to cycle through status messages
    const updateStatusMessage = () => {
      if (isProcessing) {
        setStatusMessage(statusMessages[currentMessageIndex]);
        currentMessageIndex = (currentMessageIndex + 1) % statusMessages.length;
      }
    };
    
    // Start status message cycling
    updateStatusMessage();
    const statusInterval = setInterval(updateStatusMessage, 3000);

    try {
      // Format the message with locale information
      const formattedMessage = `Please localize the following content for ${locale}: ${text}`;
      
      console.log('🚀 Making API call with payload:', {
        message: formattedMessage,
        target_language: language,
        locale: locale,
        streaming: true
      });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: formattedMessage,
          target_language: language,
          locale: locale,
          streaming: true
        }),
      });

      console.log('📡 Response received:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        ok: response.ok
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let fullContent = '';
      let validationData = null;
      let chunkCount = 0;

      console.log('🔄 Starting to read streaming response...');

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          console.log('✅ Stream completed after', chunkCount, 'chunks');
          break;
        }
        
        chunkCount++;
        const chunk = decoder.decode(value, { stream: true });
        console.log(`📦 Chunk ${chunkCount}:`, chunk);
        
        buffer += chunk;
        const lines = buffer.split('\n');
        buffer = lines.pop();
        
        console.log(`🔍 Processing ${lines.length} lines from chunk ${chunkCount}`);
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const jsonData = line.slice(6);
              console.log(`📄 Raw JSON data:`, jsonData);
              
              const data = JSON.parse(jsonData);
              console.log(`✨ Parsed data:`, data);
              
              if (data.content) {
                fullContent = data.content;
                console.log(`📝 Content updated (length: ${fullContent.length}):`, fullContent.substring(0, 100) + '...');
              }
              
              if (data.validation) {
                validationData = data.validation;
                console.log('🛡️ Validation data received:', validationData);
              }
              
              if (data.status) {
                setStatusMessage(data.status);
                console.log('📊 Status update:', data.status);
              }
              
              if (data.debug) {
                console.log('🐛 Debug info:', data.debug);
              }
              
              if (data.done) {
                console.log('🎯 Processing completed signal received');
                isProcessing = false;
                clearInterval(statusInterval);
                
                // Clean content
                let cleanContent = fullContent.trim();
                if ((cleanContent.startsWith('"') && cleanContent.endsWith('"')) ||
                    (cleanContent.startsWith("'") && cleanContent.endsWith("'"))) {
                  cleanContent = cleanContent.slice(1, -1);
                  console.log('🧹 Cleaned content (removed quotes)');
                }
                
                console.log('💾 Final result being set:', {
                  content: cleanContent.substring(0, 100) + '...',
                  validation: validationData ? 'Present' : 'Not present'
                });
                
                // Update final result only when complete
                setResult({
                  content: cleanContent,
                  validation: validationData
                });
                break;
              }
              
              if (data.error) {
                console.error('❌ Error in response data:', data.error);
                throw new Error(data.error);
              }
            } catch (parseError) {
              console.error('💥 Error parsing SSE data:', parseError);
              console.error('🔍 Problematic line:', line);
              console.error('📄 Raw line data:', Array.from(line).map(c => c.charCodeAt(0)));
            }
          } else if (line.trim()) {
            console.log('❓ Non-data line received:', line);
          }
        }
      }
      
      console.log('🏁 Final processing complete');
      
    } catch (err) {
      console.error('💥 Localization failed:', err);
      console.error('📋 Error details:', {
        name: err.name,
        message: err.message,
        stack: err.stack
      });
      isProcessing = false;
      clearInterval(statusInterval);
      setError(err.message);
    } finally {
      console.log('🧹 Cleanup: Setting loading to false');
      setIsLoading(false);
      setStatusMessage('');
    }
  };

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8" style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100vh', maxWidth: '100%', width: '100%'}}>
      <Header />
      
      <div className="grid grid-cols-1 gap-4 md:gap-6 mb-16" style={{width: '100%', maxWidth: '66%', margin: '0 auto'}}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-12" style={{width: '100%', maxWidth: '1800px', margin: '0 auto'}}>
          {/* Left Panel - Text Input */}
          <TextInputContainer
            sourceText={sourceText}
            setSourceText={setSourceText}
            targetLanguage={targetLanguage}
            setTargetLanguage={setTargetLanguage}
            isLoading={isLoading}
            onLocalize={handleLocalize}
          />
          
          {/* Right Panel - Result Output */}
          <ResultContainer
            isLoading={isLoading}
            result={result}
            statusMessage={statusMessage}
            error={error}
          />
        </div>
      </div>
      
      <footer className="text-center pt-16 pb-12 text-sm text-gray-500">
        <p className="text-md text-white mb-1">A Square Marketing AI Product by <a className="text-cyan-300 hover:text-cyan-200 transition-colors" href="https://square.enterprise.slack.com/team/U03KBTPMMB6">@amccutcheon</a> — Powered by OpenAI — Connect at <a className="text-cyan-300 hover:text-cyan-200 transition-colors" href="https://square.enterprise.slack.com/archives/C0953S30ZTL">#scout-ai-users</a></p>
      </footer>
    </div>
  );
};

export default App; 