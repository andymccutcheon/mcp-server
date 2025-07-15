#!/bin/bash
# Ultra Simple Deployment Script
# This creates a minimal deployment with just HTML/JS/CSS and no Python dependencies

set -e  # Exit on any error

# Configuration - use the exact path specified by user
TARGET_PATH="/Workspace/Users/amccutcheon@squareup.com/databricks_apps/andy-test-app_07092045"
TEMP_DIR="/tmp/simple-deploy-$(date +%s)"
APP_NAME="andy-test-app"

echo "🚀 Creating ultra simple deployment"
mkdir -p "$TEMP_DIR"
mkdir -p "$TEMP_DIR/static"

# Create a super simple HTML page
cat > "$TEMP_DIR/static/index.html" << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Marketing AI Hub</title>
    <style>
        body { 
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
            margin: 0; 
            padding: 0; 
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
        }
        .card {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            max-width: 800px;
        }
        h1 { color: #1a73e8; margin-bottom: 10px; }
        p { color: #5f6368; line-height: 1.5; margin-bottom: 20px; }
        .tools { 
            display: flex; 
            flex-wrap: wrap; 
            justify-content: center; 
            gap: 15px;
            margin-top: 30px;
        }
        .tool {
            background: #f5f7fa;
            padding: 15px;
            border-radius: 8px;
            width: 200px;
            transition: transform 0.3s, box-shadow 0.3s;
        }
        .tool:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        .tool h3 { 
            color: #1a73e8; 
            margin-top: 0; 
        }
        button {
            background-color: #1a73e8;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        button:hover {
            background-color: #0d62cb;
        }
    </style>
    <script>
        // Make absolutely sure SHOW_COMING_SOON is false
        window.SHOW_COMING_SOON = false;
        
        // Protect the value
        Object.defineProperty(window, 'SHOW_COMING_SOON', {
            value: false,
            writable: false,
            configurable: false
        });
        
        // Log the status
        console.log("SHOW_COMING_SOON =", window.SHOW_COMING_SOON);
    </script>
</head>
<body>
    <div class="card">
        <h1>Marketing AI Hub</h1>
        <p>Welcome to the Marketing AI Hub - your central resource for all marketing AI tools.</p>
        <div class="tools">
            <div class="tool">
                <h3>AudiencePond</h3>
                <p>Audience segmentation tool</p>
                <button onclick="window.location.href='/tools/audiencepond'">Open Tool</button>
            </div>
            <div class="tool">
                <h3>MessageCraft</h3>
                <p>AI message generation</p>
                <button onclick="window.location.href='/tools/messagecraft'">Open Tool</button>
            </div>
            <div class="tool">
                <h3>LFC Templates</h3>
                <p>Marketing templates</p>
                <button onclick="window.location.href='/tools/lfctemplates'">Open Tool</button>
            </div>
        </div>
    </div>
    <div style="margin-top: 20px;">
        <button onclick="checkComingSoon()">Check Flag Status</button>
    </div>
    <script>
        function checkComingSoon() {
            alert("SHOW_COMING_SOON flag is: " + window.SHOW_COMING_SOON);
        }
    </script>
</body>
</html>
EOF

# Create simple app.yaml that just serves static files
cat > "$TEMP_DIR/app.yaml" << 'EOF'
command:
  - python
  - -c
  - |
      import os
      from http.server import BaseHTTPRequestHandler, HTTPServer
      
      # Only use standard library - NO DEPENDENCIES
      class SimpleStaticServer(BaseHTTPRequestHandler):
          def do_GET(self):
              print(f"Request: {self.path}")
              
              # Default to index.html
              path = self.path
              if path == "/" or path == "":
                  path = "/index.html"
              
              # API endpoint for status check
              if path == "/api/status":
                  self.send_response(200)
                  self.send_header("Content-type", "application/json")
                  self.end_headers()
                  self.wfile.write(b'{"status":"ok", "show_coming_soon":false}')
                  return
              
              # Try to serve static file
              file_path = f"./static{path}"
              try:
                  with open(file_path, "rb") as file:
                      content = file.read()
                      
                      # Set content type based on extension
                      self.send_response(200)
                      if file_path.endswith(".html"):
                          self.send_header("Content-type", "text/html")
                      elif file_path.endswith(".js"):
                          self.send_header("Content-type", "application/javascript")
                      elif file_path.endswith(".css"):
                          self.send_header("Content-type", "text/css")
                      else:
                          self.send_header("Content-type", "application/octet-stream")
                      
                      self.end_headers()
                      self.wfile.write(content)
              except FileNotFoundError:
                  # If file not found, serve index.html (for SPA routing)
                  try:
                      with open("./static/index.html", "rb") as file:
                          content = file.read()
                          self.send_response(200)
                          self.send_header("Content-type", "text/html")
                          self.end_headers()
                          self.wfile.write(content)
                  except:
                      self.send_error(404, "File not found")
              except Exception as e:
                  print(f"Error: {e}")
                  self.send_error(500, f"Internal Server Error: {str(e)}")
      
      print("✅ Starting simple static file server")
      print("✅ SHOW_COMING_SOON is forced to FALSE")
      
      port = int(os.environ.get("PORT", 8080))
      server = HTTPServer(("0.0.0.0", port), SimpleStaticServer)
      print(f"Server running on port {port}")
      server.serve_forever()

env:
  - name: APP_NAME
    value: "Marketing AI Hub"
  - name: PYTHONUNBUFFERED
    value: "1"
EOF

# Create empty requirements.txt
touch "$TEMP_DIR/requirements.txt"

# Deploy to Databricks
echo "⬆️ Creating workspace path: $TARGET_PATH"
databricks workspace mkdirs "$TARGET_PATH" 2>/dev/null || true

echo "⬆️ Uploading to Databricks workspace: $TARGET_PATH"
databricks workspace import-dir --overwrite "$TEMP_DIR" "$TARGET_PATH"

echo "🚀 Deploying app: $APP_NAME"
databricks apps deploy "$APP_NAME" --source-code-path "$TARGET_PATH"

# Clean up
rm -rf "$TEMP_DIR"

echo "✅ Ultra simple deployment complete!" 