from flask import Flask, request, Response, jsonify, send_from_directory
import time
import json
import os
import logging
import openai
import base64
from databricks.sdk import WorkspaceClient
import httpx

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

# Test OpenAI connection on startup (but don't crash if it fails)
if client:
    try:
        logger.info("Testing OpenAI connection...")
        models = client.models.list()
        logger.info(f"✓ OpenAI connected successfully ({len(models.data)} models available)")
        
        # Test assistant access
        assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
        logger.info(f"✓ Assistant found: '{assistant.name}' using model {assistant.model}")
        
    except Exception as e:
        logger.error(f"OpenAI connection test failed: {e}")
        logger.warning("App will start but API calls will fail until this is resolved")
        client = None
else:
    logger.warning("OpenAI client not initialized - API calls will fail")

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
                                
                                # Send debug data
                                yield f"data: {json.dumps({'debug': {'response_length': len(response_text), 'parsed_successfully': parsed_data['validation'] is not None}})}\n\n"
                                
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

    # Custom HTTP Client Workaround
    class CustomHTTPClient(httpx.Client):
        def __init__(self, *args, **kwargs):
            kwargs.pop("proxies", None)  # Remove the 'proxies' argument if present
            super().__init__(*args, **kwargs)

    # Then in the OpenAI client initialization:
    client = openai.OpenAI(
        api_key=OPENAI_API_KEY,
        http_client=CustomHTTPClient()
    )

    app.run(host='0.0.0.0', debug=False, port=port) 