import os
from flask import Flask, send_from_directory, jsonify

# Create Flask app
app = Flask(__name__)

@app.route('/')
def home():
    # Use static folder as per Databricks best practices
    static_path = 'static'
    index_file = os.path.join(static_path, 'index.html')
    
    if os.path.exists(index_file):
        return send_from_directory(static_path, 'index.html')
    else:
        return f"<h1>Marketing AI Hub v2.0</h1><p>Static build not found at {static_path}</p><p>Files in current dir: {os.listdir('.')}</p>"

@app.route('/health')
def health():
    return jsonify({
        "status": "healthy",
        "version": "FINAL-TEST-2025-06-09",
        "static_exists": os.path.exists('static'),
        "index_exists": os.path.exists('static/index.html'),
        "current_files": os.listdir('.'),
        "static_files": os.listdir('static') if os.path.exists('static') else []
    })

@app.route('/assets/<path:filename>')
def assets(filename):
    return send_from_directory('static/assets', filename)

@app.route('/<path:path>')
def catch_all(path):
    # For React Router - serve index.html for all routes
    if os.path.exists('static/index.html'):
        return send_from_directory('static', 'index.html')
    else:
        return f"File not found: {path}"

if __name__ == '__main__':
    port = int(os.environ.get('DATABRICKS_APP_PORT', 8000))
    app.run(host='0.0.0.0', port=port, debug=False) 