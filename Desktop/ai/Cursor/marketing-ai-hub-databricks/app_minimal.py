from flask import Flask, jsonify
import os

app = Flask(__name__)

@app.route('/health')
def health():
    return jsonify({
        'status': 'healthy',
        'app': 'Marketing AI Hub - Minimal Test',
        'port': os.environ.get('PORT', '8080')
    })

@app.route('/')
def home():
    return '''
    <html>
        <head><title>Marketing AI Hub - Test</title></head>
        <body>
            <h1>🚀 Marketing AI Hub</h1>
            <p>Minimal Flask app is working!</p>
            <p>This confirms the basic Databricks Apps setup is functional.</p>
            <a href="/health">Health Check</a>
        </body>
    </html>
    '''

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    print(f"Starting minimal Flask app on port {port}")
    
    app.run(
        host='0.0.0.0',
        port=port,
        debug=False
    ) 