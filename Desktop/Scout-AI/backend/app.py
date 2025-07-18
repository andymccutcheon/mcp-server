from flask import Flask, request, Response, jsonify, send_from_directory
import time
import json
import os

# Use appropriate static folder path based on whether we're in development or production
# In development, we use "../frontend/dist"
# In production deployment, the static files are copied to "static"
static_folder = "static" if os.path.exists("static") else "../frontend/dist"
app = Flask(__name__, static_folder=static_folder)

# Mock language data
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
    {"code": "pt-pt", "name": "PT-PT", "flag": "🇵🇹", "locale": "pt-pt"},
    {"code": "de-de", "name": "DE-DE", "flag": "🇩🇪", "locale": "de-de"},
]

# Mock response generator for streaming API
def generate_mock_stream_response(message, language):
    # Yield initial status
    yield f"data: {json.dumps({'status': 'in_progress'})}\n\n"
    time.sleep(1)
    
    # Mock translation based on language
    if language == "es-us":
        translation = "Esta es una traducción simulada al español de EE. UU."
        chunks = ["Esta es ", "una traducción ", "simulada ", "al español ", "de EE. UU."]
    elif language == "fr-fr":
        translation = "Ceci est une traduction simulée en français."
        chunks = ["Ceci est ", "une traduction ", "simulée ", "en français."]
    else:
        # For other languages, just add a prefix
        translation = f"[{language.upper()}] {message}"
        chunks = [f"[{language.upper()}] ", message[:10], message[10:]]
    
    # Stream chunks with delay
    for chunk in chunks:
        yield f"data: {json.dumps({'content': chunk})}\n\n"
        time.sleep(0.5)
    
    # Send mock validation data
    validation_data = {
        "localizationChecklist": [
            "Cultural references adapted for target locale",
            "Currency symbols converted appropriately",
            "Date formats adjusted to locale standards"
        ],
        "styleValidation": [
            "Brand voice maintained in translation",
            "Marketing terminology appropriately localized",
            "Persuasive elements preserved"
        ],
        "finalRationale": "This translation preserves the marketing intent while adapting cultural references to resonate with the target audience."
    }
    
    yield f"data: {json.dumps({'validation': validation_data})}\n\n"
    
    # Mark as complete
    yield f"data: {json.dumps({'status': 'completed', 'done': True})}\n\n"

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
    data = request.json
    message = data.get('message', '')
    target_language = data.get('target_language', 'es-us')
    
    # Return streaming response
    return Response(
        generate_mock_stream_response(message, target_language),
        mimetype='text/event-stream'
    )

@app.route('/api/chat-sync', methods=['POST'])
def chat_sync():
    data = request.json
    message = data.get('message', '')
    target_language = data.get('target_language', 'es-us')
    
    # Mock translation
    if target_language == "es-us":
        translation = "Esta es una traducción simulada al español de EE. UU."
    elif target_language == "fr-fr":
        translation = "Ceci est une traduction simulée en français."
    else:
        translation = f"[{target_language.upper()}] {message}"
    
    # Mock validation data
    validation_data = {
        "localizationChecklist": [
            "Cultural references adapted for target locale",
            "Currency symbols converted appropriately",
            "Date formats adjusted to locale standards"
        ],
        "styleValidation": [
            "Brand voice maintained in translation",
            "Marketing terminology appropriately localized",
            "Persuasive elements preserved"
        ],
        "finalRationale": "This translation preserves the marketing intent while adapting cultural references to resonate with the target audience."
    }
    
    return jsonify({
        "content": translation,
        "validation": validation_data
    })

@app.route('/health')
def health():
    return jsonify({
        "app": "healthy",
        "openai": "available"
    })

@app.route('/ping')
def ping():
    return "pong"

@app.route('/api/verify-assistant')
def verify_assistant():
    return jsonify({
        "status": "success",
        "assistant": {
            "id": "asst_mock123456",
            "name": "Localization Assistant",
            "model": "gpt-4o-mini",
            "created_at": int(time.time()),
            "instructions_length": 1024,
            "tools_count": 2,
            "has_retrieval": True,
            "has_code_interpreter": False,
            "has_function_calling": True
        }
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', debug=True, port=5000) 