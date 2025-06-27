from flask import Flask, send_from_directory, jsonify, request

app = Flask(__name__, static_folder="static")

@app.route("/")
def serve_index():
    return send_from_directory("static", "index.html")

@app.route("/api/save-audience", methods=["POST"])
def save_audience():
    # This would connect to a database in a real implementation
    # For now, just return success
    return jsonify({"status": "success", "message": "Audience saved successfully"})

@app.route("/api/health")
def health_check():
    return jsonify({"status": "healthy", "version": "2.1.0"})