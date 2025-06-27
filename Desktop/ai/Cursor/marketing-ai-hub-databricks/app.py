from flask import Flask, send_from_directory, jsonify, request

# Create Flask app with static folder pointing to react_build
app = Flask(__name__, static_folder="react_build")

def get_user_info():
    """Extract user information from Databricks Apps headers"""
    return {
        'user_id': request.headers.get('X-Forwarded-User'),
        'username': request.headers.get('X-Forwarded-Preferred-Username'),
        'email': request.headers.get('X-Forwarded-Email'),
        'client_ip': request.headers.get('X-Real-Ip'),
        'request_id': request.headers.get('X-Request-Id'),
        'host': request.headers.get('X-Forwarded-Host')
    }

@app.route("/")
def serve_index():
    """Serve the React app"""
    return send_from_directory("react_build", "index.html")

@app.route("/assets/<path:filename>")
def serve_assets(filename):
    """Serve React app assets"""
    return send_from_directory("react_build/assets", filename)

@app.route("/api/health")
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy", 
        "app": "Marketing AI Hub",
        "version": "1.0.0"
    })

@app.route("/api/user")
def api_user():
    """API endpoint to get user information"""
    user_info = get_user_info()
    return jsonify(user_info)

@app.route("/api/headers")
def api_headers():
    """Debug endpoint to view all headers"""
    return jsonify(dict(request.headers))

# Catch-all route for React Router
@app.route("/<path:path>")
def catch_all(path):
    """Serve React app for all other routes (SPA routing)"""
    return send_from_directory("react_build", "index.html") 