import os
from flask import Flask, render_template, request, jsonify, Response, stream_template
import openai
import json
import time
import sys
from functools import wraps
import logging
import httpx
from dotenv import load_dotenv

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Databricks secret integration
def get_databricks_secret(scope_name, secret_name):
    """Get secret from Databricks secret scope using multiple methods"""
    # 1. Try dbutils (primary method in Databricks)
    try:
        from pyspark.dbutils import DBUtils
        from pyspark.sql import SparkSession
        
        # Get or create spark session
        spark = SparkSession.builder.getOrCreate()
        dbutils = DBUtils(spark)
        
        # Get secret using dbutils
        secret_value = dbutils.secrets.get(scope="amccutcheon", key="OPENAI_API_KEY")
        if secret_value:
            logger.info(f"Retrieved secret {secret_name} using dbutils")
            return secret_value
    except Exception as e:
        logger.warning(f"Could not fetch secret using dbutils: {e}")
    
    # 2. Try Databricks SDK
    try:
        from databricks.sdk import WorkspaceClient
        w = WorkspaceClient()
        secret_value = w.secrets.get_secret(scope=scope_name, key=secret_name)
        logger.info(f"Retrieved secret {secret_name} using SDK")
        return secret_value.value
    except Exception as e:
        logger.warning(f"Could not fetch secret from SDK: {e}")
    
    # 3. Fallback to environment variable for local development
    env_value = os.getenv(secret_name)
    if env_value:
        logger.info(f"Retrieved secret {secret_name} from environment")
    return env_value

# Direct dbutils access helper for Databricks environments
def get_dbutils():
    """Get dbutils if available in current environment"""
    try:
        from pyspark.dbutils import DBUtils
        from pyspark.sql import SparkSession
        spark = SparkSession.builder.getOrCreate() 
        return DBUtils(spark)
    except ImportError:
        logger.warning("Could not import dbutils (not running in Databricks)")
        return None
    except Exception as e:
        logger.warning(f"Error getting dbutils: {e}")
        return None

# Initialize OpenAI client
def get_openai_api_key():
    """Get OpenAI API key from various sources"""
    
    # TEMPORARY: Hardcoded API key for testing - REMOVED FOR SECURITY
    hardcoded_key = "YOUR_API_KEY_HERE"
    if hardcoded_key != "YOUR_API_KEY_HERE":
        logger.info("Using hardcoded API key for testing")
        return hardcoded_key
    
    # 1. Try dbutils FIRST (official Databricks method)
    try:
        from pyspark.dbutils import DBUtils
        from pyspark.sql import SparkSession
        
        spark = SparkSession.builder.getOrCreate()
        dbutils = DBUtils(spark)
        
        # Use the official Databricks method
        api_key = dbutils.secrets.get(scope="amccutcheon", key="OPENAI_API_KEY")
        if api_key:
            logger.info("Successfully retrieved API key using dbutils.secrets.get()")
            return api_key
    except Exception as e:
        logger.warning(f"Could not fetch secret using dbutils: {e}")
    
    # 2. Try Databricks SDK as fallback
    try:
        from databricks.sdk import WorkspaceClient
        w = WorkspaceClient()
        secret_value = w.secrets.get_secret(scope="amccutcheon", key="OPENAI_API_KEY")
        api_key = secret_value.value
        logger.info("Successfully retrieved API key from Databricks SDK (fallback)")
        return api_key
    except Exception as e:
        logger.warning(f"Could not fetch secret from Databricks SDK: {e}")
    
    # 3. Only use environment variable in development
    if os.getenv("FLASK_ENV") != "production":
        api_key = os.getenv("OPENAI_API_KEY")
        if api_key:
            logger.info("Successfully retrieved API key from environment variables (dev mode)")
            return api_key
    else:
        logger.warning("Skipping environment variable in production mode")
    
    logger.error("Could not retrieve OpenAI API key from any source")
    return None

# Get the API key
openai_api_key = get_openai_api_key()

# Add detailed logging here
if not openai_api_key:
    logger.error("FATAL: No OpenAI API key found - cannot start app")
    logger.error("This should not happen if SDK is working...")
    raise RuntimeError("OpenAI API key is required but not found in any source (dbutils, SDK, environment)")

logger.info(f"Found OpenAI API key (starts with: {openai_api_key[:5]}...)")
logger.info(f"API key length: {len(openai_api_key)}")
logger.info(f"API key type: {type(openai_api_key)}")
logger.info(f"OpenAI package version: {openai.__version__}")

# Configuration
ASSISTANT_ID = os.getenv("OPENAI_ASSISTANT_ID", "asst_LEt6vZ64DYmp7l0CpOszZifD")
ASSISTANT_MODEL = "gpt-4o-mini"
logger.info(f"Using OpenAI Assistant ID: {ASSISTANT_ID} with model {ASSISTANT_MODEL}")

try:
    # Initialize client
    logger.info("Initializing OpenAI client...")
    client = openai.OpenAI(api_key=openai_api_key)
    
    # Test basic connectivity
    logger.info("Testing OpenAI API connectivity...")
    models = client.models.list()
    logger.info(f"✓ OpenAI API connected successfully ({len(models.data)} models available)")
    
    # Test assistant access
    logger.info(f"Testing assistant access: {ASSISTANT_ID}")
    assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
    logger.info(f"✓ Assistant found: '{assistant.name}' using model {assistant.model}")
    
    logger.info("🚀 OpenAI client fully initialized and tested!")
    
except Exception as e:
    logger.error(f"FAILED to initialize OpenAI client: {str(e)}")
    logger.error(f"Exception type: {type(e)}")
    logger.error("Full error details:", exc_info=True)
    logger.warning("⚠️  App will start but API endpoints will return 503 errors")
    client = None  # Set client to None so app can still start

if client is None:
    logger.error("WARNING: Application started without a working OpenAI client. API endpoints will return 503 errors.")

def handle_errors(f):
    """Error handling decorator"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        try:
            return f(*args, **kwargs)
        except Exception as e:
            logger.error(f"Error in {f.__name__}: {str(e)}")
            return jsonify({"error": str(e)}), 500
    return decorated_function

@app.route("/")
def index():
    """Main application page"""
    return app.send_static_file("index.html")

@app.route("/ping")
def ping():
    """Basic health check endpoint"""
    return "pong"

@app.route("/health")
def health():
    """Extended health check with service status"""
    status = {
        "app": "healthy",
        "openai": "available" if client is not None else "unavailable"
    }
    return jsonify(status)

@app.route("/debug")
def debug():
    """Debug endpoint for configuration troubleshooting (only in non-prod)"""
    if os.getenv("FLASK_ENV") == "production" and request.args.get("force") != "true":
        return jsonify({"error": "Debug endpoint disabled in production. Add ?force=true to override."}), 403
        
    # Get secrets sources information
    sources_info = {}
    
    # Check dbutils
    if 'dbutils' in globals():
        try:
            dbutils.secrets.list("yamcc")
            sources_info["dbutils"] = "available (can list secrets)"
        except Exception as e:
            sources_info["dbutils"] = f"available but error: {str(e)}"
    else:
        sources_info["dbutils"] = "not available"
    
    # Check SDK
    try:
        from databricks.sdk import WorkspaceClient
        w = WorkspaceClient()
        w.secrets.list_secrets("yamcc")
        sources_info["databricks_sdk"] = "connected (can list secrets)"
    except Exception as e:
        sources_info["databricks_sdk"] = f"error: {str(e)}"
    
    # Check environment
    if os.getenv("OPENAI_API_KEY"):
        sources_info["env_var"] = "set"
    else:
        sources_info["env_var"] = "not set"
        
    # Check OpenAI client
    openai_status = {}
    if client is not None:
        try:
            # Test the client
            models = client.models.list()
            openai_status["status"] = "connected"
            openai_status["models_count"] = len(models.data)
            openai_status["model_examples"] = [m.id for m in models.data[:3]]
        except Exception as e:
            openai_status["status"] = "error"
            openai_status["error"] = str(e)
    else:
        openai_status["status"] = "not initialized"
    
    # Check assistant
    assistant_status = {}
    if client is not None and ASSISTANT_ID:
        try:
            # Get assistant details
            assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
            assistant_status["status"] = "available"
            assistant_status["name"] = assistant.name
            assistant_status["model"] = assistant.model
        except Exception as e:
            assistant_status["status"] = "error"
            assistant_status["error"] = str(e)
    else:
        assistant_status["status"] = "not available"
        assistant_status["reason"] = "client not initialized or assistant ID not set"
    
    # Get configuration details
    config = {
        "api_key_source": sources_info,
        "openai": openai_status,
        "assistant": assistant_status,
        "app_config": {
            "flask_env": os.getenv("FLASK_ENV", "not set"),
            "databricks_host": os.getenv("DATABRICKS_HOST", "not set"),
            "python_version": sys.version,
            "pyspark_available": "pyspark" in sys.modules,
            "openai_version": openai.__version__
        }
    }
    
    return jsonify(config)

@app.route("/api/chat", methods=["POST"])
@handle_errors
def chat():
    """
    Main chat API endpoint that uses OpenAI's Assistant API and returns validation data
    """
    logger.info("=== CHAT ENDPOINT CALLED ===")
    
    if not client:
        logger.error("No OpenAI client available")
        return jsonify({
            "error": "No OpenAI API client available"
        }), 500
    
    try:
        # Log the raw request
        logger.info("Getting request data...")
        data = request.get_json()
        logger.info(f"Request data: {data}")
        
        user_message = data.get("message", "")
        target_language = data.get("target_language", "")
        locale = data.get("locale", "en-us")
        use_streaming = data.get("streaming", True)
        
        logger.info(f"Parsed request - Message length: {len(user_message)}, Language: {target_language}, Locale: {locale}")
        
        # Add message length validation
        if len(user_message) > 10000:  # 10k character limit
            logger.warning(f"Message too long: {len(user_message)} characters")
            return jsonify({"error": "Message too long. Please keep under 10,000 characters."}), 400
        
        # Add target language validation
        if not target_language or len(target_language) > 100:
            logger.error(f"Invalid target language: {target_language}")
            return jsonify({"error": "Invalid target language provided"}), 400
        
        if not user_message:
            logger.error("No message provided in request")
            return jsonify({"error": "No message provided"}), 400
        
        if not target_language:
            logger.error("No target language provided in request")
            return jsonify({"error": "No target language provided"}), 400
        
        # Build the prompt with clear instructions for validation outputs
        system_message = f"""You are Jennifer Laurence Fishburne, an elite marketing localization expert with strict access to the {target_language} Localization Guide and three global guides (Global Writing Guide; Voice & Tone Guide).

Please localize the following text to {target_language}, then return **only** a JSON object with these four fields:

1. **localized_copy** (string)  
   - Full localized content in plain text, faithfully following both the locale-specific and global guides.

2. **example_driven_checklist** (array of strings, MUST be in English)  
   - 3–5 pre-formatted checklist items, each as a single string like:
   - "Original: 'summer projects' → Localized: 'proyectos de verano' (Spanish Localization Guide §2.1 - seasonal terminology preferred over literal translation)"

3. **validation_checklist** (array of strings, MUST be in English)  
   - 3–5 high-level validation points as strings, e.g.:  
   - "Brand voice alignment confirmed per Voice & Tone Guide"  
   - "Legal compliance validated per {target_language} Localization Guide"

4. **final_rationale** (string, MUST be in English)  
   - A 2–3 sentence summary explaining how this demonstrates full adherence to all style guides and why the output is production-ready.

**IMPORTANT:**  
- Output **only** valid JSON - no markdown code blocks or commentary
- Each example_driven_checklist item should be a complete, self-contained string
- Cite exact guide names/sections in your examples and validation points

Text to localize:  
{user_message}"""
        
        logger.info(f"Built system message, length: {len(system_message)}")
        
        # Test client before proceeding
        logger.info("Testing OpenAI client connectivity...")
        try:
            # Quick test to ensure client works
            models = client.models.list()
            logger.info(f"✓ Client test passed - {len(models.data)} models available")
        except Exception as client_error:
            logger.error(f"Client test failed: {client_error}")
            return jsonify({
                "error": f"OpenAI client test failed: {str(client_error)}"
            }), 500
        
        # Create thread and process...
        logger.info("Creating OpenAI thread...")
        thread = client.beta.threads.create()
        thread_id = thread.id
        logger.info(f"✓ Created thread: {thread_id}")
        
        logger.info("Adding message to thread...")
        message = client.beta.threads.messages.create(
            thread_id=thread_id,
            role="user",
            content=system_message
        )
        logger.info(f"✓ Added message to thread: {message.id}")
        
        logger.info("Creating run...")
        run = client.beta.threads.runs.create(
            thread_id=thread_id,
            assistant_id=ASSISTANT_ID,
            instructions="Provide accurate localization with validation data in the specified format."
        )
        run_id = run.id
        logger.info(f"✓ Created run: {run_id}")
        
        if use_streaming:
            def generate():
                status = None
                last_status = None
                timeout_count = 0
                MAX_TIMEOUT = 120  # Increase to 2 minutes (120 seconds)
                
                while status not in ["completed", "failed", "cancelled", "expired"] and timeout_count < MAX_TIMEOUT:
                    try:
                        run_status = client.beta.threads.runs.retrieve(
                            thread_id=thread_id,
                            run_id=run_id
                        )
                        status = run_status.status
                        
                        if status != last_status:
                            logger.info(f"Run status changed to: {status}")
                            yield f"data: {json.dumps({'status': status})}\n\n"
                            last_status = status
                        
                        if status == "completed":
                            messages = client.beta.threads.messages.list(
                                thread_id=thread_id
                            )
                            
                            for message in messages.data:
                                if message.role == "assistant":
                                    for content_item in message.content:
                                        if content_item.type == "text":
                                            response_text = content_item.text.value
                                            if response_text:
                                                # Parse the structured response
                                                parsed_data = parse_assistant_response(response_text)
                                                
                                                # Send debug data to frontend
                                                yield f"data: {json.dumps({'debug': {'raw_response': response_text[:1000], 'parsed_keys': list(parsed_data.keys())}})}\n\n"
                                                
                                                # Send the main content
                                                yield f"data: {json.dumps({'content': parsed_data['content']})}\n\n"
                                                
                                                # Send validation data
                                                if parsed_data['validation']:
                                                    yield f"data: {json.dumps({'validation': parsed_data['validation']})}\n\n"
                                                
                                                yield f"data: {json.dumps({'done': True})}\n\n"
                                                return
                        
                        elif status in ["failed", "cancelled", "expired"]:
                            error_msg = f"Run failed with status: {status}"
                            if hasattr(run_status, "last_error") and run_status.last_error:
                                error_msg += f" - {run_status.last_error}"
                            yield f"data: {json.dumps({'error': error_msg, 'done': True})}\n\n"
                            return
                        
                        time.sleep(1)
                        timeout_count += 1
                        
                    except Exception as e:
                        logger.error(f"Error in streaming response: {e}", exc_info=True)
                        yield f"data: {json.dumps({'error': str(e), 'done': True})}\n\n"
                        return
                
                if timeout_count >= MAX_TIMEOUT:
                    yield f"data: {json.dumps({'error': 'Request timed out', 'done': True})}\n\n"
            
            return Response(generate(), mimetype='text/event-stream')
            
        else:
            # Non-streaming synchronous response
            timeout_count = 0
            MAX_TIMEOUT = 120  # Also increase this one
            
            while timeout_count < MAX_TIMEOUT:
                run_status = client.beta.threads.runs.retrieve(
                    thread_id=thread_id,
                    run_id=run_id
                )
                
                if run_status.status == "completed":
                    # Get the messages
                    messages = client.beta.threads.messages.list(
                        thread_id=thread_id
                    )
                    
                    # Find the assistant's response
                    for message in messages.data:
                        if message.role == "assistant":
                            for content_item in message.content:
                                if content_item.type == "text":
                                    return jsonify({
                                        "content": content_item.text.value,
                                        "done": True
                                    })
                    
                    # If we get here, no response was found
                    return jsonify({
                        "error": "No response content found",
                        "done": True
                    }), 500
                    
                elif run_status.status in ["failed", "cancelled", "expired"]:
                    error_msg = f"Run failed with status: {run_status.status}"
                    if hasattr(run_status, "last_error") and run_status.last_error:
                        error_msg += f" - {run_status.last_error}"
                    return jsonify({
                        "error": error_msg,
                        "done": True
                    }), 500
                
                time.sleep(1)
                timeout_count += 1
            
            # If we get here, we timed out
            return jsonify({
                "error": "Request timed out",
                "done": True
            }), 504
            
    except Exception as e:
        logger.error(f"Error in chat endpoint: {e}", exc_info=True)
        return jsonify({
            "error": f"Server error: {str(e)}"
        }), 500

def parse_assistant_response(response_text):
    """Parse the structured JSON response from the assistant"""
    try:
        import json
        import re
        
        # Log the raw response for debugging
        logger.info(f"Raw response length: {len(response_text)} characters")
        logger.info(f"Raw response (first 500 chars): {response_text[:500]}")
        
        # Try to extract JSON from markdown code blocks first
        json_match = re.search(r'```json\s*\n(.*?)\n```', response_text, re.DOTALL)
        if json_match:
            json_text = json_match.group(1)
            logger.info("Found JSON in markdown code block")
            logger.info(f"Extracted JSON length: {len(json_text)} characters")
        else:
            # If no code block, try the entire response
            json_text = response_text
            logger.info("No markdown code block found, trying entire response")
        
        # Try to parse as JSON
        try:
            json_response = json.loads(json_text)
            logger.info("Successfully parsed JSON response")
            logger.info(f"JSON keys found: {list(json_response.keys())}")
            
            # Log each field for debugging
            logger.info(f"localized_copy length: {len(json_response.get('localized_copy', ''))}")
            logger.info(f"example_driven_checklist type: {type(json_response.get('example_driven_checklist', 'MISSING'))}")
            logger.info(f"example_driven_checklist content: {json_response.get('example_driven_checklist', 'MISSING')}")
            logger.info(f"validation_checklist type: {type(json_response.get('validation_checklist', 'MISSING'))}")
            logger.info(f"validation_checklist content: {json_response.get('validation_checklist', 'MISSING')}")
            logger.info(f"final_rationale length: {len(json_response.get('final_rationale', ''))}")
            
            # Extract sections from JSON structure using new schema
            sections = {
                'content': json_response.get('localized_copy', ''),
                'validation': {
                    'localizationChecklist': json_response.get('example_driven_checklist', []),  # Send raw array
                    'styleValidation': format_validation_from_json(json_response.get('validation_checklist', [])),
                    'finalRationale': json_response.get('final_rationale', '')
                }
            }
            
            logger.info(f"Parsed sections - Content: {len(sections['content'])} chars")
            logger.info(f"Localization checklist length: {len(sections['validation']['localizationChecklist'])}")
            logger.info(f"Style validation length: {len(sections['validation']['styleValidation'])}")
            logger.info(f"Final rationale length: {len(sections['validation']['finalRationale'])}")
            
            return sections
            
        except json.JSONDecodeError as e:
            logger.warning(f"JSON parsing failed: {e}")
            logger.warning("Response is not valid JSON, falling back to text parsing")
            # Fallback to existing regex parsing for backward compatibility
            return parse_text_response(response_text)
            
    except Exception as e:
        logger.error(f"Error parsing assistant response: {e}", exc_info=True)
        return {
            'content': response_text,  # Fallback to full response
            'validation': None
        }

def format_checklist_from_json(checklist_array):
    """Format the example-driven checklist from JSON array to display text"""
    if not checklist_array:
        return ""
    
    # Handle both array of objects and array of strings
    if isinstance(checklist_array[0], dict):
        # Original format with objects
        formatted_items = []
        for item in checklist_array:
            formatted_item = f"""Original term or phrase: "{item.get('original', '')}"
Localized result: "{item.get('localized', '')}"
Guide reference and rationale: {item.get('reference', '')} - {item.get('rationale', '')}"""
            formatted_items.append(formatted_item)
        return "\n\n".join(formatted_items)
    else:
        # New format with simple strings
        return "\n".join([f"• {item}" for item in checklist_array])

def format_validation_from_json(validation_array):
    """Format the validation checklist from JSON array to display text"""
    if not validation_array:
        return ""
    
    # Remove bullet points since frontend uses green check emojis
    return "\n".join(validation_array)

def parse_text_response(response_text):
    """Fallback function to parse text-based responses if JSON fails"""
    logger.warning("Falling back to text parsing - JSON parsing failed")
    
    # Return the full response as content if we can't parse structure
    return {
        'content': response_text,
        'validation': None
    }

@app.route("/api/languages")
def get_languages():
    """Return supported languages for localization in custom order"""
    languages = [
        {"code": "es-us", "name": "ES-US", "flag": "🇺🇸", "locale": "es-us"},
        {"code": "en-au", "name": "EN-AU", "flag": "🇦🇺", "locale": "en-au"},
        {"code": "en-ca", "name": "EN-CA", "flag": "🇨🇦", "locale": "en-ca"},
        {"code": "fr-ca", "name": "FR-CA", "flag": "🇨🇦", "locale": "fr-ca"},
        {"code": "en-gb", "name": "EN-GB", "flag": "🇬🇧", "locale": "en-gb"},
        {"code": "en-ie", "name": "EN-IE", "flag": "🇮🇪", "locale": "en-ie"},
        {"code": "ja-jp", "name": "JA-JP", "flag": "🇯🇵", "locale": "ja-jp"},
        {"code": "es-es", "name": "ES-ES", "flag": "🇪🇸", "locale": "es-es"},
        {"code": "fr-fr", "name": "FR-FR", "flag": "🇫🇷", "locale": "fr-fr"},
        {"code": "ca-es", "name": "CA-ES", "flag": "🇪🇸", "locale": "ca-es"}
    ]
    return jsonify(languages)

@app.route("/api/verify-assistant")
@handle_errors
def verify_assistant():
    """Verify if the assistant exists and is properly configured"""
    if not client:
        return jsonify({
            "status": "error",
            "message": "OpenAI client not initialized"
        }), 503
    
    if not ASSISTANT_ID:
        return jsonify({
            "status": "error", 
            "message": "Assistant ID not configured"
        }), 503
    
    try:
        assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
        
        # Check if the assistant exists
        return jsonify({
            "status": "success",
            "assistant": {
                "id": assistant.id,
                "name": assistant.name,
                "model": assistant.model,
                "created_at": assistant.created_at,
                "instructions_length": len(assistant.instructions) if assistant.instructions else 0,
                "tools_count": len(assistant.tools) if assistant.tools else 0,
                "has_retrieval": any(tool.type == "retrieval" for tool in assistant.tools) if assistant.tools else False,
                "has_code_interpreter": any(tool.type == "code_interpreter" for tool in assistant.tools) if assistant.tools else False,
                "has_function_calling": any(tool.type == "function" for tool in assistant.tools) if assistant.tools else False
            }
        })
    except Exception as e:
        logger.error(f"Error verifying assistant: {e}", exc_info=True)
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@app.route("/api/test-openai", methods=["GET"])
@handle_errors
def test_openai():
    """Test OpenAI configuration and connection"""
    if not client:
        return jsonify({
            "success": False,
            "error": "OpenAI client not initialized",
            "client_exists": False
        })
    
    response = {
        "success": True,
        "client_exists": True,
        "api_key_exists": bool(client.api_key),
        "openai_version": openai.__version__,
        "assistant_id": ASSISTANT_ID,
        "model": ASSISTANT_MODEL
    }
    
    # Test getting the assistant
    try:
        assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
        response["assistant_found"] = True
        response["assistant_name"] = assistant.name
        response["assistant_model"] = assistant.model
        response["assistant_tools"] = [tool.type for tool in assistant.tools]
    except Exception as e:
        response["assistant_found"] = False
        response["assistant_error"] = str(e)
    
    # Test models API
    try:
        models = client.models.list()
        response["models_api_success"] = True
        response["available_models"] = [model.id for model in models.data[:5]]  # Just show first 5 models
    except Exception as e:
        response["models_api_success"] = False
        response["models_api_error"] = str(e)
    
    return jsonify(response)

@app.route("/api/direct-test", methods=["POST", "GET"])
@handle_errors
def direct_test():
    """Test with parameters from the successful cURL request"""
    import json
    import httpx
    
    if request.method == "GET":
        # If GET, use a default test message
        test_text = "Summer brings increased demand for home projects, upgrades, and professional services—and that makes it a prime time to grow your business online."
        target_language = "Spanish (Spain)"
        locale = "es-es"
    else:
        # If POST, get parameters from request
        data = request.get_json() or {}
        test_text = data.get("text", "Summer brings increased demand for home projects, upgrades, and professional services—and that makes it a prime time to grow your business online.")
        target_language = data.get("target_language", "Spanish (Spain)")
        locale = data.get("locale", "es-es")
    
    response_data = {
        "test_text": test_text,
        "target_language": target_language,
        "locale": locale,
        "openai_version": openai.__version__,
        "assistant_id": ASSISTANT_ID,
        "model": ASSISTANT_MODEL
    }
    
    try:
        api_key = client.api_key if client else None
        if not api_key:
            return jsonify({
                "error": "No API key available"
            }), 500
            
        response_data["api_key_starts_with"] = api_key[:5] if api_key else None
        
        # Headers exactly as in working cURL request
        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
            "OpenAI-Beta": "assistants=v2"
        }
        
        response_data["headers"] = {
            "Content-Type": "application/json",
            "Authorization": "Bearer sk-...REDACTED",
            "OpenAI-Beta": "assistants=v2"
        }
        
        # 1. Create a new assistant or use existing
        use_existing = True
        if use_existing:
            assistant_url = f"https://api.openai.com/v1/assistants/{ASSISTANT_ID}"
            with httpx.Client(timeout=30.0) as http_client:
                assistant_response = http_client.get(assistant_url, headers=headers)
                response_data["get_assistant_status"] = assistant_response.status_code
                
                if assistant_response.status_code == 200:
                    assistant_data = assistant_response.json()
                    response_data["assistant"] = {
                        "id": assistant_data.get("id"),
                        "name": assistant_data.get("name"),
                        "model": assistant_data.get("model")
                    }
                else:
                    response_data["assistant_error"] = assistant_response.text
        else:
            # Create a new assistant like in the working cURL
            assistant_url = "https://api.openai.com/v1/assistants"
            assistant_body = {
                "instructions": f"Localize this content to {target_language}: {test_text}",
                "name": "Localization Assistant",
                "tools": [{"type": "file_search"}],
                "model": ASSISTANT_MODEL
            }
            
            with httpx.Client(timeout=30.0) as http_client:
                assistant_response = http_client.post(assistant_url, json=assistant_body, headers=headers)
                response_data["create_assistant_status"] = assistant_response.status_code
                
                if assistant_response.status_code in [200, 201]:
                    assistant_data = assistant_response.json()
                    response_data["new_assistant"] = {
                        "id": assistant_data.get("id"),
                        "name": assistant_data.get("name"),
                        "model": assistant_data.get("model")
                    }
                    # Use this new assistant
                    assistant_id = assistant_data.get("id")
                else:
                    response_data["assistant_error"] = assistant_response.text
                    return jsonify(response_data), 500
        
        # 2. Create a thread
        thread_url = "https://api.openai.com/v1/threads"
        with httpx.Client(timeout=30.0) as http_client:
            thread_response = http_client.post(thread_url, json={}, headers=headers)
            response_data["thread_status"] = thread_response.status_code
            
            if thread_response.status_code in [200, 201]:
                thread_data = thread_response.json()
                thread_id = thread_data.get("id")
                response_data["thread_id"] = thread_id
                
                # 3. Add a message
                message_url = f"https://api.openai.com/v1/threads/{thread_id}/messages"
                message_body = {
                    "role": "user",
                    "content": f"Please localize the following text to {target_language}:\n\n\"{test_text}\"\n\nPlease consult the document in your vector-store named 'localization-style-guide-{locale}.md' for specific localization guidelines."
                }
                
                message_response = http_client.post(message_url, json=message_body, headers=headers)
                response_data["message_status"] = message_response.status_code
                
                if message_response.status_code in [200, 201]:
                    # 4. Create a run
                    runs_url = f"https://api.openai.com/v1/threads/{thread_id}/runs"
                    run_body = {
                        "assistant_id": ASSISTANT_ID
                    }
                    
                    run_response = http_client.post(runs_url, json=run_body, headers=headers)
                    response_data["run_status"] = run_response.status_code
                    
                    if run_response.status_code in [200, 201]:
                        run_data = run_response.json()
                        run_id = run_data.get("id")
                        response_data["run_id"] = run_id
                        
                        # 5. Poll for completion (up to 5 times)
                        MAX_POLLS = 5
                        for i in range(MAX_POLLS):
                            time.sleep(2)  # Wait 2 seconds between polls
                            
                            run_status_url = f"https://api.openai.com/v1/threads/{thread_id}/runs/{run_id}"
                            run_status_response = http_client.get(run_status_url, headers=headers)
                            
                            if run_status_response.status_code == 200:
                                run_status_data = run_status_response.json()
                                status = run_status_data.get("status")
                                response_data[f"poll_{i+1}_status"] = status
                                
                                if status == "completed":
                                    # Get messages
                                    messages_url = f"https://api.openai.com/v1/threads/{thread_id}/messages"
                                    messages_response = http_client.get(messages_url, headers=headers)
                                    
                                    if messages_response.status_code == 200:
                                        messages_data = messages_response.json()
                                        messages = messages_data.get("data", [])
                                        
                                        # Find the most recent assistant message
                                        assistant_messages = [m for m in messages if m.get("role") == "assistant"]
                                        if assistant_messages:
                                            latest_message = assistant_messages[0]
                                            content = latest_message.get("content", [])
                                            text_content = [c.get("text", {}).get("value", "") for c in content if c.get("type") == "text"]
                                            response_data["localized_text"] = "\n".join(text_content)
                                            break  # Exit the polling loop
                                    
                                elif status in ["failed", "cancelled", "expired"]:
                                    response_data["error"] = f"Run {status}: {run_status_data.get('last_error', {}).get('message', 'Unknown error')}"
                                    break  # Exit the polling loop
                            
                            # If we've reached the last poll and still no completion
                            if i == MAX_POLLS - 1:
                                response_data["error"] = "Timed out waiting for completion"
                        
                    else:
                        response_data["run_error"] = run_response.text
                else:
                    response_data["message_error"] = message_response.text
            else:
                response_data["thread_error"] = thread_response.text
                
    except Exception as e:
        response_data["error"] = str(e)
        logger.error(f"Error in direct test: {e}", exc_info=True)
    
    return jsonify(response_data)

@app.route("/api/chat-fallback", methods=["POST"])
@handle_errors
def chat_fallback():
    """Fallback chat endpoint using standard ChatCompletions API instead of Assistants"""
    if client is None:
        return jsonify({
            "error": "OpenAI service unavailable. Please check API key configuration."
        }), 503
    
    data = request.get_json()
    
    if not data or "message" not in data:
        return jsonify({"error": "Message is required"}), 400
    
    user_message = data["message"]
    stream_enabled = data.get("stream", True)
    
    logger.info(f"Processing fallback chat message: {user_message[:100]}...")
    
    try:
        # Use ChatCompletions API directly
        if stream_enabled:
            return Response(
                stream_chat_completion(user_message),
                mimetype="text/event-stream",
                headers={
                    "Cache-Control": "no-cache",
                    "Connection": "keep-alive",
                    "Access-Control-Allow-Origin": "*",
                }
            )
        else:
            # Non-streaming response
            response = client.chat.completions.create(
                model="gpt-4-turbo",
                messages=[
                    {"role": "system", "content": "You are a helpful localization assistant that helps translate content to different languages."},
                    {"role": "user", "content": user_message}
                ]
            )
            return jsonify({"response": response.choices[0].message.content})
    except Exception as e:
        logger.error(f"Error in chat fallback: {e}", exc_info=True)
        return jsonify({"error": str(e)}), 500

def stream_chat_completion(user_message):
    """Generate streaming chat completion response using SSE"""
    try:
        logger.info(f"[F1] Starting streaming completion for message: {user_message[:50]}...")
        
        # Create the chat completion with streaming
        stream = client.chat.completions.create(
            model="gpt-4-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful localization assistant that helps translate content to different languages."},
                {"role": "user", "content": user_message}
            ],
            stream=True
        )
        
        logger.info("[F2] Stream created successfully")
        content = ""
        
        # Stream the response
        for chunk in stream:
            if chunk.choices[0].delta.content is not None:
                content_delta = chunk.choices[0].delta.content
                content += content_delta
                yield f"data: {json.dumps({'type': 'text', 'content': content_delta})}\n\n"
        
        logger.info("[F3] Streaming completed successfully")
        yield f"data: {json.dumps({'type': 'done'})}\n\n"
                
    except Exception as e:
        error_msg = f"Chat completion streaming error: {str(e)}"
        logger.error(f"[ERROR-F] {error_msg}", exc_info=True)
        yield f"data: {json.dumps({'type': 'error', 'content': error_msg})}\n\n"

@app.route("/api/chat-sync", methods=["POST"])
@handle_errors
def chat_sync():
    """
    Synchronous chat endpoint that uses OpenAI's Assistant API.
    This is a fallback endpoint that doesn't use streaming.
    """
    if not client:
        return jsonify({
            "error": "No OpenAI API client available"
        }), 500
    
    try:
        data = request.get_json()
        user_message = data.get("message", "")
        target_language = data.get("target_language", "")
        locale = data.get("locale", "en-us")
        
        if not user_message:
            return jsonify({"error": "No message provided"}), 400
        
        if not target_language:
            return jsonify({"error": "No target language provided"}), 400
        
        # Build the prompt with clear instructions
        system_message = f"""Please translate the following text to {target_language}:

"{user_message}" """
        
        # Create a thread
        thread = client.beta.threads.create()
        thread_id = thread.id
        
        # Add the message
        client.beta.threads.messages.create(
            thread_id=thread_id,
            role="user",
            content=system_message
        )
        
        # Create and run the assistant
        run = client.beta.threads.runs.create(
            thread_id=thread_id,
            assistant_id=ASSISTANT_ID,
            instructions="Provide accurate localization following the style guide. Output ONLY the translated text without additional commentary."
        )
        
        # Wait for completion with timeout
        timeout_count = 0
        MAX_TIMEOUT = 120  # Also increase this one
        
        while timeout_count < MAX_TIMEOUT:
            run_status = client.beta.threads.runs.retrieve(
                thread_id=thread_id,
                run_id=run.id
            )
            
            if run_status.status == "completed":
                # Get the messages
                messages = client.beta.threads.messages.list(
                    thread_id=thread_id
                )
                
                # Find the assistant's response
                for message in messages.data:
                    if message.role == "assistant":
                        for content_item in message.content:
                            if content_item.type == "text":
                                return jsonify({
                                    "content": content_item.text.value,
                                    "done": True
                                })
                
                return jsonify({
                    "error": "No response content found",
                    "done": True
                }), 500
                
            elif run_status.status in ["failed", "cancelled", "expired"]:
                error_msg = f"Run failed with status: {run_status.status}"
                if hasattr(run_status, "last_error") and run_status.last_error:
                    error_msg += f" - {run_status.last_error}"
                return jsonify({
                    "error": error_msg,
                    "done": True
                }), 500
            
            time.sleep(1)
            timeout_count += 1
        
        return jsonify({
            "error": "Request timed out",
            "done": True
        }), 504
        
    except Exception as e:
        logger.error(f"Error in chat sync endpoint: {e}", exc_info=True)
        return jsonify({
            "error": f"Server error: {str(e)}"
        }), 500

@app.route('/api/test-config', methods=['GET'])
def test_config():
    """Test endpoint to verify OpenAI client configuration"""
    if client is None:
        return jsonify({
            'status': 'error',
            'message': 'OpenAI client not initialized',
            'details': {
                'api_key_found': openai_api_key is not None,
                'assistant_id': ASSISTANT_ID,
                'model': ASSISTANT_MODEL
            }
        }), 500
    
    try:
        # Test the client with a simple models list request
        models = client.models.list()
        return jsonify({
            'status': 'success',
            'message': 'OpenAI client initialized and working',
            'details': {
                'api_key_found': True,
                'api_key_prefix': openai_api_key[:5] if openai_api_key else None,
                'assistant_id': ASSISTANT_ID,
                'model': ASSISTANT_MODEL,
                'available_models': len(models.data)
            }
        })
    except Exception as e:
        logger.error(f"Error testing OpenAI client: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': f'Error testing OpenAI client: {str(e)}',
            'details': {
                'api_key_found': openai_api_key is not None,
                'assistant_id': ASSISTANT_ID,
                'model': ASSISTANT_MODEL
            }
        }), 500

@app.route("/api/debug-secret", methods=["GET"])
def debug_secret():
    """Debug endpoint to check what's actually in the secret"""
    if os.getenv("FLASK_ENV") == "production" and request.args.get("force") != "true":
        return jsonify({"error": "Debug endpoint disabled in production. Add ?force=true to override."}), 403
    
    results = {}
    
    # Try Databricks SDK
    try:
        from databricks.sdk import WorkspaceClient
        w = WorkspaceClient()
        secret_value = w.secrets.get_secret(scope="amccutcheon", key="OPENAI_API_KEY")
        api_key = secret_value.value
        results["databricks_sdk"] = {
            "success": True,
            "starts_with": api_key[:10] if api_key else None,
            "length": len(api_key) if api_key else 0,
            "is_valid_format": api_key.startswith("sk-") if api_key else False
        }
    except Exception as e:
        results["databricks_sdk"] = {
            "success": False,
            "error": str(e)
        }
    
    return jsonify(results)

@app.route("/api/debug-prompt", methods=["POST"])
def debug_prompt():
    """Debug endpoint to see what prompt would be sent"""
    if os.getenv("FLASK_ENV") == "production":
        return jsonify({"error": "Debug endpoint disabled in production"}), 403
    
    data = request.get_json()
    user_message = data.get("message", "")
    target_language = data.get("target_language", "")
    
    system_message = f"""Please translate the following text to {target_language}:

"{user_message}" """
    
    return jsonify({"prompt": system_message})

@app.route("/api/debug-parsing", methods=["POST"])
def debug_parsing():
    """Debug endpoint to test response parsing"""
    if os.getenv("FLASK_ENV") == "production":
        return jsonify({"error": "Debug endpoint disabled in production"}), 403
    
    data = request.get_json()
    test_response = data.get("response_text", "")
    
    if not test_response:
        return jsonify({"error": "No response_text provided"}), 400
    
    # Test the parsing function
    parsed_data = parse_assistant_response(test_response)
    
    return jsonify({
        "parsed_data": parsed_data,
        "content_length": len(parsed_data['content']) if parsed_data['content'] else 0,
        "has_validation": parsed_data['validation'] is not None,
        "validation_sections": {
            "checklist_length": len(parsed_data['validation']['localizationChecklist']) if parsed_data['validation'] else 0,
            "validation_length": len(parsed_data['validation']['styleValidation']) if parsed_data['validation'] else 0,
            "rationale_length": len(parsed_data['validation']['finalRationale']) if parsed_data['validation'] else 0
        } if parsed_data['validation'] else None
    })

@app.route("/api/test-simple", methods=["POST"])
def test_simple():
    """Simple test endpoint to isolate the 500 error"""
    try:
        logger.info("=== SIMPLE TEST ENDPOINT CALLED ===")
        
        # Test 1: Can we get request data?
        data = request.get_json()
        logger.info(f"✓ Got request data: {type(data)}")
        
        # Test 2: Is OpenAI client available?
        if not client:
            return jsonify({"error": "OpenAI client not available", "test": "failed"}), 500
        
        logger.info("✓ OpenAI client is available")
        
        # Test 3: Can we call OpenAI API?
        models = client.models.list()
        logger.info(f"✓ OpenAI API call successful - {len(models.data)} models")
        
        # Test 4: Can we access the assistant?
        assistant = client.beta.assistants.retrieve(ASSISTANT_ID)
        logger.info(f"✓ Assistant retrieved: {assistant.name}")
        
        return jsonify({
            "status": "success",
            "client_available": True,
            "models_count": len(models.data),
            "assistant_name": assistant.name,
            "test": "passed"
        })
        
    except Exception as e:
        logger.error(f"Error in simple test: {str(e)}", exc_info=True)
        return jsonify({
            "error": str(e),
            "test": "failed",
            "error_type": type(e).__name__
        }), 500

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({"error": "Not found"}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({"error": "Internal server error"}), 500

if __name__ == "__main__":
    # Local development
    app.run(host="0.0.0.0", port=5000, debug=True) 