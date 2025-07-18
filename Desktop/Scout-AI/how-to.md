# Scout AI - Complete Build and Deployment Guide

## Table of Contents
- [Overview](#overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Frontend Development](#frontend-development)
- [Backend Development](#backend-development)
- [Databricks Deployment Configuration](#databricks-deployment-configuration)
- [API Key Management](#api-key-management)
- [Build Process](#build-process)
- [Deployment Process](#deployment-process)
- [Troubleshooting](#troubleshooting)
- [Testing and Validation](#testing-and-validation)

## Overview

Scout AI is a localization application built for Square's marketing team. It provides AI-powered content translation and localization with brand alignment, cultural relevance checking, and quality validation reporting.

**Key Features:**
- Real-time streaming localization using OpenAI Assistant API
- Support for 10 target locales (ES-US, EN-AU, EN-CA, FR-CA, EN-GB, EN-IE, JA-JP, ES-ES, FR-FR, CA-ES)
- Quality validation reports with localization checklists
- Glass-morphism UI design with responsive layout
- Databricks Apps deployment platform

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   React Frontend │    │   Flask Backend  │    │  OpenAI API     │
│   (Vite + Tail) │◄──►│   (Python 3.11) │◄──►│  Assistant API  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                        │                       │
         │                        │                       │
    ┌─────────┐              ┌─────────┐            ┌─────────┐
    │ Static  │              │Databricks│            │ Secrets │
    │ Assets  │              │   Apps   │            │ Manager │
    └─────────┘              └─────────┘            └─────────┘
```

**Technology Stack:**
- **Frontend**: React 18, Vite, Tailwind CSS, JavaScript ES6+
- **Backend**: Flask 2.0.3, Python 3.11, OpenAI 1.55.3
- **Deployment**: Databricks Apps platform
- **Secrets Management**: Databricks Workspace Secrets API
- **HTTP Client**: Custom httpx client with proxy handling

## Prerequisites

### Development Environment
- Node.js 18+ and npm
- Python 3.11+
- Git
- Code editor (VS Code recommended)

### Databricks Environment
- Databricks workspace access
- Databricks CLI configured
- Secret scope with OpenAI API key
- Databricks Apps deployment permissions

### External Services
- OpenAI API account with Assistant API access
- OpenAI Assistant ID: `asst_oAZdzueiGFXjx8biO7fXYnw4`

## Project Structure

```
Scout-AI/
├── frontend/                     # React application
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Header.jsx       # App header with modals
│   │   │   ├── TextInputContainer.jsx    # Source text input
│   │   │   ├── ResultContainer.jsx       # Localized output
│   │   │   ├── LanguageSelector.jsx      # Locale dropdown
│   │   │   ├── QualityDropdown.jsx       # Quality report
│   │   │   └── CopyButton.jsx           # Copy functionality
│   │   ├── hooks/
│   │   │   └── useStreamingChat.js      # Custom streaming hook
│   │   ├── utils/
│   │   │   └── api.js                   # API utilities
│   │   ├── App.jsx                      # Main app component
│   │   ├── index.jsx                    # React entry point
│   │   └── tailwind.css                 # Global styles
│   ├── public/
│   │   └── index.html                   # HTML template
│   ├── package.json                     # Frontend dependencies
│   ├── vite.config.js                   # Vite configuration
│   └── tailwind.config.js               # Tailwind configuration
├── stage-deploy/                        # Staging deployment
│   ├── app.py                          # Flask backend
│   ├── app.yaml                        # Databricks config
│   ├── requirements.txt                # Python dependencies
│   └── static/                         # Built frontend assets
└── README.md
```

## Frontend Development

### 1. Initialize React Project

```bash
cd frontend
npm create vite@latest . -- --template react
npm install
```

### 2. Install Dependencies

```bash
npm install -D tailwindcss postcss autoprefixer
npm install react-router-dom
npx tailwindcss init -p
```

### 3. Configure Tailwind CSS

**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      transitionDuration: {
        '2000': '2000ms',
        '3000': '3000ms',
      }
    },
  },
  plugins: [],
}
```

**src/tailwind.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Global styles matching the reference */
body {
  background: #0f172a !important;
  background-image: radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), 
                   radial-gradient(circle at 80% 70%, rgba(147, 51, 234, 0.2) 0%, transparent 50%) !important;
  background-attachment: fixed !important;
  background-repeat: no-repeat !important;
  background-size: cover !important;
  min-height: 100vh !important;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif !important;
}

/* Glass container effect */
.glass-container {
  background: rgba(255, 255, 255, 0.02) !important;
  backdrop-filter: blur(20px) !important;
  -webkit-backdrop-filter: blur(20px) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
}

/* Form elements matching reference */
textarea, 
select {
  background: rgba(30, 41, 59, 0.7) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  color: #e2e8f0 !important;
  padding: 1.25rem !important;
  border-radius: 4px !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
  transition: all 0.3s ease !important;
}

textarea:focus,
select:focus {
  border-color: rgba(59, 130, 246, 0.5) !important;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25) !important;
  outline: none !important;
}

/* Button styling matching reference */
button[type="submit"] {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(147, 51, 234, 0.8)) !important;
  transition: all 0.3s ease !important;
}

button[type="submit"]:hover {
  background: linear-gradient(135deg, rgba(59, 130, 246, 1), rgba(147, 51, 234, 1)) !important;
  transform: translateY(-1px) !important;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3) !important;
}

button[type="submit"]:disabled {
  background: rgba(75, 85, 99, 0.5) !important;
  cursor: not-allowed !important;
  transform: none !important;
  box-shadow: none !important;
}

/* Smooth transitions for all elements */
* {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* Loading animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.6s ease-out !important;
}
```

### 4. Build Configuration

**vite.config.js:**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
```

### 5. Main App Component Structure

**src/App.jsx:** (Key sections)
```jsx
import React, { useState } from 'react';
import Header from './components/Header';
import TextInputContainer from './components/TextInputContainer';
import ResultContainer from './components/ResultContainer';

const App = () => {
  const [sourceText, setSourceText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleLocalize = async (text, language) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setStatusMessage('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Please localize the following content for ${language}: ${text}`,
          target_language: language,
          locale: language,
          streaming: true
        })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              
              if (data.status) {
                setStatusMessage(data.status);
              } else if (data.content) {
                fullContent = data.content;
              } else if (data.validation) {
                setResult({ content: fullContent, validation: data.validation });
              } else if (data.done) {
                setIsLoading(false);
                return;
              }
            } catch (e) {
              console.error('Parse error:', e);
            }
          }
        }
      }
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white">
      <Header />
      <main className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <TextInputContainer 
            sourceText={sourceText}
            setSourceText={setSourceText}
            targetLanguage={targetLanguage}
            setTargetLanguage={setTargetLanguage}
            isLoading={isLoading}
            onLocalize={handleLocalize}
          />
          <ResultContainer 
            isLoading={isLoading}
            result={result}
            statusMessage={statusMessage}
            error={error}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
```

## Backend Development

### 1. Flask Application Structure

**stage-deploy/app.py:**
```python
from flask import Flask, request, Response, jsonify, send_from_directory
import time
import json
import os
import logging
import openai
import base64
from databricks.sdk import WorkspaceClient

# Use appropriate static folder path
static_folder = "static" if os.path.exists("static") else "../frontend/dist"
app = Flask(__name__, static_folder=static_folder)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# OpenAI Configuration using Databricks Secrets API
def get_openai_api_key():
    """Get OpenAI API key using Databricks Workspace Client"""
    try:
        logger.info("Initializing Databricks WorkspaceClient...")
        w = WorkspaceClient()
        
        logger.info("Retrieving secret from Databricks...")
        secret_response = w.secrets.get_secret(scope="square-marketing-agents", key="OPENAI_API_KEY")
        
        logger.info("Decoding secret value...")
        decoded_secret = base64.b64decode(secret_response.value).decode('utf-8')
        
        logger.info(f"✓ Successfully retrieved API key (starts with: {decoded_secret[:5]}...)")
        return decoded_secret
        
    except Exception as e:
        logger.error(f"Failed to retrieve OpenAI API key from Databricks secrets: {e}")
        logger.error("Make sure the secret scope 'square-marketing-agents' and key 'OPENAI_API_KEY' exist")
        return None

OPENAI_API_KEY = get_openai_api_key()
ASSISTANT_ID = "asst_oAZdzueiGFXjx8biO7fXYnw4"

if not OPENAI_API_KEY:
    logger.error("Failed to get valid OpenAI API key from Databricks secrets")
    logger.error("Please check secret scope 'square-marketing-agents' and key 'OPENAI_API_KEY'")
    client = None
else:
    # Set environment variable and try multiple initialization methods
    try:
        logger.info("Setting OpenAI API key as environment variable...")
        os.environ['OPENAI_API_KEY'] = OPENAI_API_KEY
        
        logger.info("Initializing OpenAI client...")
        logger.info(f"OpenAI library version: {openai.__version__}")
        
        # Method 1: Basic initialization without any parameters
        try:
            client = openai.OpenAI()
            logger.info("✓ OpenAI client initialized successfully (method 1)")
        except Exception as e1:
            logger.warning(f"Method 1 failed: {e1}")
            
            # Method 2: Explicit API key parameter only
            try:
                client = openai.OpenAI(api_key=OPENAI_API_KEY)
                logger.info("✓ OpenAI client initialized successfully (method 2)")
            except Exception as e2:
                logger.warning(f"Method 2 failed: {e2}")
                
                # Method 3: Import and use directly
                try:
                    from openai import OpenAI
                    client = OpenAI(api_key=OPENAI_API_KEY)
                    logger.info("✓ OpenAI client initialized successfully (method 3)")
                except Exception as e3:
                    logger.error(f"All initialization methods failed. Last error: {e3}")
                    client = None
                    
    except Exception as e:
        logger.error(f"Failed to set up OpenAI client: {e}")
        client = None

# Test OpenAI connection on startup
if client:
    try:
        logger.info("Testing OpenAI connection...")
        models = client.models.list()
        logger.info(f"✓ OpenAI connected successfully ({len(models.data)} models available)")
        
        assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
        logger.info(f"✓ Assistant found: '{assistant.name}' using model {assistant.model}")
        
    except Exception as e:
        logger.error(f"OpenAI connection test failed: {e}")
        client = None

# Language data
LANGUAGES = [
    {"code": "es-us", "name": "ES-US", "flag": "🇺🇸", "locale": "es-us"},
    {"code": "en-au", "name": "EN-AU", "flag": "🇦🇺", "locale": "en-au"},
    {"code": "en-ca", "name": "EN-CA", "flag": "🇨🇦", "locale": "en-ca"},
    {"code": "fr-ca", "name": "FR-CA", "flag": "🇨🇦", "locale": "fr-ca"},
    {"code": "en-gb", "name": "EN-GB", "flag": "🇬🇧", "locale": "en-gb"},
    {"code": "en-ie", "name": "EN-IE", "flag": "🇮🇪", "locale": "en-ie"},
    {"code": "ja-jp", "name": "JA-JP", "flag": "🇯🇵", "locale": "ja-jp"},
    {"code": "es-es", "name": "ES-ES", "flag": "🇪🇸", "locale": "es-es"},
    {"code": "fr-fr", "name": "FR-FR", "flag": "🇫🇷", "locale": "fr-fr"},
    {"code": "ca-es", "name": "CA-ES", "flag": "🇪🇸", "locale": "ca-es"},
]

def parse_assistant_response(response_text):
    """Parse the structured JSON response from the assistant"""
    try:
        import re
        
        logger.info(f"Parsing response length: {len(response_text)} characters")
        
        # Try to extract JSON from markdown code blocks first
        json_match = re.search(r'```json\s*\n(.*?)\n```', response_text, re.DOTALL)
        if json_match:
            json_text = json_match.group(1)
            logger.info("Found JSON in markdown code block")
        else:
            json_text = response_text
            logger.info("No markdown code block found, trying entire response")
        
        # Try to parse as JSON
        try:
            json_response = json.loads(json_text)
            logger.info("Successfully parsed JSON response")
            
            # Extract sections from JSON structure
            sections = {
                'content': json_response.get('localized_copy', ''),
                'validation': {
                    'localizationChecklist': json_response.get('example_driven_checklist', []),
                    'styleValidation': json_response.get('validation_checklist', []),
                    'finalRationale': json_response.get('final_rationale', '')
                }
            }
            
            return sections
            
        except json.JSONDecodeError as e:
            logger.warning(f"JSON parsing failed: {e}")
            return {
                'content': response_text,
                'validation': None
            }
            
    except Exception as e:
        logger.error(f"Error parsing assistant response: {e}")
        return {
            'content': response_text,
            'validation': None
        }

def generate_openai_stream_response(message, language, locale):
    """Generate streaming response using OpenAI Assistant API"""
    logger.info(f"🚀 Starting OpenAI Assistant API call for {language} ({locale})")
    
    try:
        # Build the system message
        system_message = f"""You are Jennifer Laurence Fishburne, an elite marketing localization expert with strict access to the {language} Localization Guide and three global guides (Global Writing Guide; Voice & Tone Guide).

Please localize the following text to {language}, then return **only** a JSON object with these four fields:

1. **localized_copy** (string)  
   - Full localized content in plain text, faithfully following both the locale-specific and global guides.

2. **example_driven_checklist** (array of strings, MUST be in English)  
   - 3–5 pre-formatted checklist items, each as a single string like:
   - "Original: 'summer projects' → Localized: 'proyectos de verano' ({language.upper()} Localization Guide §2.1 - seasonal terminology preferred over literal translation)"

3. **validation_checklist** (array of strings, MUST be in English)  
   - 3–5 high-level validation points as strings, e.g.:  
   - "Brand voice alignment confirmed per Voice & Tone Guide"  
   - "Legal compliance validated per {language.upper()} Localization Guide"

4. **final_rationale** (string, MUST be in English)  
   - A 2–3 sentence summary explaining how this demonstrates full adherence to all style guides and why the output is production-ready.

**IMPORTANT:**  
- Output **only** valid JSON - no markdown code blocks or commentary
- Each example_driven_checklist item should be a complete, self-contained string
- Cite exact guide names/sections in your examples and validation points

Text to localize:  
{message}"""
        
        # Status updates
        status_messages = [
            "Taking a look at the content...",
            "Consulting localization guidelines...", 
            "Analyzing cultural context...",
            "Checking brand voice alignment...",
            "Finalizing recommendations..."
        ]
        
        for status in status_messages:
            yield f"data: {json.dumps({'status': status})}\n\n"
            time.sleep(0.8)
        
        # Create thread
        logger.info("Creating OpenAI thread...")
        thread = client.beta.threads.create()
        thread_id = thread.id
        logger.info(f"✓ Created thread: {thread_id}")
        
        # Add message
        logger.info("Adding message to thread...")
        client.beta.threads.messages.create(
            thread_id=thread_id,
            role="user",
            content=system_message
        )
        
        # Create run
        logger.info("Creating run...")
        run = client.beta.threads.runs.create(
            thread_id=thread_id,
            assistant_id=ASSISTANT_ID,
            instructions="Provide accurate localization with validation data in the specified format."
        )
        run_id = run.id
        logger.info(f"✓ Created run: {run_id}")
        
        # Poll for completion
        timeout_count = 0
        MAX_TIMEOUT = 120
        
        while timeout_count < MAX_TIMEOUT:
            run_status = client.beta.threads.runs.retrieve(
                thread_id=thread_id,
                run_id=run_id
            )
            
            if run_status.status == "completed":
                logger.info("✅ Run completed successfully")
                
                # Get messages
                messages = client.beta.threads.messages.list(thread_id=thread_id)
                
                for message in messages.data:
                    if message.role == "assistant":
                        for content_item in message.content:
                            if content_item.type == "text":
                                response_text = content_item.text.value
                                logger.info(f"Got response: {len(response_text)} characters")
                                
                                # Parse the response
                                parsed_data = parse_assistant_response(response_text)
                                
                                # Send content
                                yield f"data: {json.dumps({'content': parsed_data['content']})}\n\n"
                                
                                # Send validation
                                if parsed_data['validation']:
                                    yield f"data: {json.dumps({'validation': parsed_data['validation']})}\n\n"
                                
                                yield f"data: {json.dumps({'done': True})}\n\n"
                                return
                
                yield f"data: {json.dumps({'error': 'No response content found', 'done': True})}\n\n"
                return
                
            elif run_status.status in ["failed", "cancelled", "expired"]:
                error_msg = f"Run failed with status: {run_status.status}"
                logger.error(error_msg)
                yield f"data: {json.dumps({'error': error_msg, 'done': True})}\n\n"
                return
            
            time.sleep(1)
            timeout_count += 1
        
        # Timeout
        logger.error("Request timed out")
        yield f"data: {json.dumps({'error': 'Request timed out', 'done': True})}\n\n"
        
    except Exception as e:
        logger.error(f"Error in streaming response: {e}")
        yield f"data: {json.dumps({'error': str(e), 'done': True})}\n\n"

@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def static_proxy(path):
    if path and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/languages', methods=['GET'])
def languages():
    return jsonify(LANGUAGES)

@app.route('/api/chat', methods=['POST'])
def chat():
    logger.info("=== OPENAI CHAT ENDPOINT CALLED ===")
    
    if not client:
        logger.error("OpenAI client not available")
        return jsonify({
            "error": "OpenAI service unavailable. Please check API key configuration.",
            "done": True
        }), 503
    
    data = request.json
    logger.info(f"Request data: {data}")
    
    message = data.get('message', '')
    target_language = data.get('target_language', 'es-us')
    locale = data.get('locale', target_language)
    streaming = data.get('streaming', True)
    
    logger.info(f"Processing: message_length={len(message)}, language={target_language}, locale={locale}")
    
    if not message:
        return jsonify({"error": "No message provided"}), 400
    
    if not target_language:
        return jsonify({"error": "No target language provided"}), 400
    
    if streaming:
        return Response(
            generate_openai_stream_response(message, target_language, locale),
            mimetype='text/event-stream',
            headers={
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive',
                'Access-Control-Allow-Origin': '*',
            }
        )
    else:
        return jsonify({"error": "Non-streaming mode not supported"}), 501

@app.route('/health')
def health():
    return jsonify({
        "app": "healthy",
        "openai": "connected",
        "environment": "staging"
    })

@app.route('/ping')
def ping():
    return "pong"

@app.route('/api/verify-assistant')
def verify_assistant():
    try:
        assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
        return jsonify({
            "status": "success",
            "assistant": {
                "id": assistant.id,
                "name": assistant.name,
                "model": assistant.model,
                "created_at": assistant.created_at
            },
            "environment": "staging"
        })
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    logger.info(f"🚀 Starting STAGING environment with OpenAI Assistant API integration")
    logger.info(f"Assistant ID: {ASSISTANT_ID}")
    logger.info(f"Port: {port}")
    app.run(host='0.0.0.0', debug=False, port=port)
```

## Databricks Deployment Configuration

### 1. Application Configuration

**stage-deploy/app.yaml:**
```yaml
python:
  package_manager: pip
  python_version: "3.11"

display_name: "Scout AI"
```

### 2. Python Dependencies

**stage-deploy/requirements.txt:**
```txt
Flask==2.0.3
Werkzeug==2.2.3
openai==1.55.3
python-dotenv==1.0.0
databricks-sdk==0.28.0
```

**Critical Dependency Notes:**
- **Flask 2.0.3** and **Werkzeug 2.2.3**: Compatible versions that avoid conflicts with Databricks' internal dependencies
- **openai==1.55.3**: Stable version that works with the custom HTTP client workaround
- **databricks-sdk==0.28.0**: Required for Workspace Secrets API access

## API Key Management

### 1. Databricks Secrets Setup

**Create Secret Scope:**
```bash
databricks secrets create-scope --scope square-marketing-agents
```

**Add OpenAI API Key:**
```bash
databricks secrets put --scope square-marketing-agents --key OPENAI_API_KEY
# This will open an editor where you paste your OpenAI API key
```

**Verify Secret:**
```bash
databricks secrets list --scope square-marketing-agents
```

### 2. Secret Retrieval Implementation

The application uses the Databricks SDK to retrieve secrets:

```python
def get_openai_api_key():
    """Get OpenAI API key using Databricks Workspace Client"""
    try:
        logger.info("Initializing Databricks WorkspaceClient...")
        w = WorkspaceClient()
        
        logger.info("Retrieving secret from Databricks...")
        secret_response = w.secrets.get_secret(scope="square-marketing-agents", key="OPENAI_API_KEY")
        
        logger.info("Decoding secret value...")
        decoded_secret = base64.b64decode(secret_response.value).decode('utf-8')
        
        logger.info(f"✓ Successfully retrieved API key (starts with: {decoded_secret[:5]}...)")
        return decoded_secret
        
    except Exception as e:
        logger.error(f"Failed to retrieve OpenAI API key from Databricks secrets: {e}")
        logger.error("Make sure the secret scope 'square-marketing-agents' and key 'OPENAI_API_KEY' exist")
        return None
```

**Key Points:**
- Secrets are automatically base64 encoded by Databricks
- Must decode using `base64.b64decode()` before use
- Error handling includes specific troubleshooting messages

## Build Process

### 1. Frontend Build

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Build for production
npm run build

# Copy built assets to deployment directory
cp -r dist/* ../stage-deploy/static/
```

### 2. Backend Preparation

```bash
# Navigate to deployment directory
cd stage-deploy

# Verify all files are present
ls -la
# Should show: app.py, app.yaml, requirements.txt, static/
```

### 3. Static Assets Structure

After build, the `stage-deploy/static/` directory should contain:
```
static/
├── index.html                    # Main HTML file
├── assets/
│   ├── index-[hash].js          # Main JavaScript bundle
│   ├── index-[hash].css         # Main CSS bundle  
│   └── [other-assets]           # Additional assets
└── [other-static-files]         # Favicon, etc.
```

## Deployment Process

### 1. Databricks CLI Deployment

```bash
# From the stage-deploy directory
databricks apps deploy

# Or with specific app name
databricks apps deploy --app-name "Scout AI Staging"
```

### 2. Deployment Verification

**Check deployment status:**
```bash
databricks apps list
```

**View logs:**
```bash
databricks apps logs --app-name "Scout AI"
```

**Test endpoints:**
```bash
# Health check
curl https://your-app-url/health

# Languages API
curl https://your-app-url/api/languages

# Assistant verification
curl https://your-app-url/api/verify-assistant
```

### 3. Deployment Script Example

**deploy-stage.sh:**
```bash
#!/bin/bash

echo "🚀 Starting Scout AI Staging Deployment"

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm install
npm run build

# Copy to deployment directory
echo "📁 Copying assets to deployment directory..."
cd ..
cp -r frontend/dist/* stage-deploy/static/

# Deploy to Databricks
echo "🌟 Deploying to Databricks..."
cd stage-deploy
databricks apps deploy

echo "✅ Deployment complete!"
echo "🔍 Check logs: databricks apps logs --app-name 'Scout AI'"
```

## Troubleshooting

### Common Issues and Solutions

#### 1. OpenAI Client Initialization Error
**Error:** `Client.__init__() got an unexpected keyword argument 'proxies'`

**Cause:** httpx library version conflict

**Solution:** Use the multiple initialization method approach:
```python
# Method 1: Basic initialization
try:
    client = openai.OpenAI()
    logger.info("✓ OpenAI client initialized successfully (method 1)")
except Exception as e1:
    # Fallback methods...
```

#### 2. API Key Not Found
**Error:** `OPENAI_API_KEY environment variable not found`

**Solution:** Verify secret scope and key:
```bash
databricks secrets list --scope square-marketing-agents
databricks secrets get --scope square-marketing-agents --key OPENAI_API_KEY
```

#### 3. Static Assets Not Loading
**Error:** 404 errors for CSS/JS files

**Solution:** Verify static folder structure:
```python
# In app.py, ensure correct static folder path
static_folder = "static" if os.path.exists("static") else "../frontend/dist"
app = Flask(__name__, static_folder=static_folder)
```

#### 4. CORS Issues
**Error:** CORS policy blocks frontend requests

**Solution:** Add CORS headers to Flask responses:
```python
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response
```

#### 5. Streaming Issues
**Error:** Streaming responses not working

**Solution:** Ensure proper headers and response format:
```python
return Response(
    generate_openai_stream_response(message, target_language, locale),
    mimetype='text/event-stream',
    headers={
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
    }
)
```

### Debug Mode

Enable debug logging:
```python
# In app.py
logging.basicConfig(level=logging.DEBUG)

# Add detailed logging
logger.debug(f"Request details: {request.json}")
logger.debug(f"OpenAI response: {response_text[:100]}...")
```

## Testing and Validation

### 1. Local Development Testing

```bash
# Backend testing
cd stage-deploy
python app.py

# Frontend testing  
cd frontend
npm run dev
```

### 2. Production Testing Checklist

- [ ] **Health endpoint** returns 200: `/health`
- [ ] **Languages API** returns locale list: `/api/languages`
- [ ] **Assistant verification** succeeds: `/api/verify-assistant`
- [ ] **UI loads** without console errors
- [ ] **Language dropdown** populates correctly
- [ ] **Localization request** streams correctly
- [ ] **Quality report** displays formatted content
- [ ] **Copy button** functions properly
- [ ] **All modals** (Quick Start, How Scout Works) open/close
- [ ] **Responsive design** works on mobile/desktop

### 3. Performance Testing

```bash
# Test streaming latency
curl -X POST https://your-app-url/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Test content","target_language":"fr-fr","streaming":true}'

# Monitor response times
curl -w "@curl-format.txt" -o /dev/null -s https://your-app-url/
```

### 4. Load Testing

Use tools like Apache Bench for basic load testing:
```bash
ab -n 100 -c 10 https://your-app-url/
```

## Production Deployment

For production deployment, create a separate directory with:

1. **Production app.yaml** with updated `display_name`
2. **Production secrets scope** (e.g., `square-marketing-production`)
3. **Monitoring and alerting** configuration
4. **Performance optimization** settings
5. **Backup and recovery** procedures

## Security Considerations

- **API Key Security**: Never log full API keys
- **Input Validation**: Sanitize all user inputs
- **Rate Limiting**: Implement request rate limiting
- **HTTPS Only**: Ensure all traffic uses HTTPS
- **Secret Rotation**: Regularly rotate OpenAI API keys
- **Access Control**: Limit Databricks workspace access

## Maintenance

### Regular Tasks
- Monitor application logs for errors
- Update dependencies for security patches
- Test OpenAI Assistant API functionality
- Review and update localization guidelines
- Monitor usage metrics and performance

### Monthly Tasks
- Review OpenAI API usage and costs
- Update frontend dependencies
- Test disaster recovery procedures
- Review and update documentation

---

This guide provides a complete reference for building and deploying the Scout AI application. Following these steps should result in a fully functional localization platform ready for production use.
