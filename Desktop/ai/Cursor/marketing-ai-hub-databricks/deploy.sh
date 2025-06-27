#!/bin/bash

# Deploy script for Marketing AI Hub to Databricks Apps
# Based on working reference pattern with Gunicorn

set -e  # Exit on any error

echo "🚀 Starting Databricks Apps deployment..."

# Configuration
APP_PATH="/Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub"
DEPLOY_DIR="/tmp/marketing-ai-hub-deploy"

# Clean up any previous deployment directory
echo "🧹 Cleaning up previous deployment directory..."
rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"

# Copy essential files only (based on working reference pattern)
echo "📁 Copying deployment files..."
cp app.py "$DEPLOY_DIR/"
cp app.yaml "$DEPLOY_DIR/"
cp requirements.txt "$DEPLOY_DIR/"

# Copy React build if it exists
if [ -d "react_build" ]; then
    echo "📦 Copying React build..."
    cp -r react_build "$DEPLOY_DIR/"
else
    echo "⚠️  No react_build directory found. Creating minimal static folder..."
    mkdir -p "$DEPLOY_DIR/static"
    echo "<html><body><h1>Marketing AI Hub</h1><p>React build not found</p></body></html>" > "$DEPLOY_DIR/static/index.html"
fi

echo "📋 Deployment directory contents:"
ls -la "$DEPLOY_DIR"

# Upload to Databricks workspace
echo "⬆️  Uploading to Databricks workspace..."
databricks workspace import-dir "$DEPLOY_DIR" "$APP_PATH" --overwrite

# Deploy the app
echo "🎯 Deploying Databricks app..."
databricks apps deploy marketing-ai-hub --source-code-path "$APP_PATH"

# Check deployment status
echo "✅ Checking deployment status..."
databricks apps list --app-name marketing-ai-hub

echo "🎉 Deployment complete!"
echo ""
echo "📍 Your app should be available at:"
echo "   https://your-workspace.cloud.databricks.com/ml/apps/marketing-ai-hub"
echo ""
echo "🔧 To check app logs:"
echo "   databricks apps logs marketing-ai-hub"
echo ""
echo "🔄 To redeploy:"
echo "   ./deploy.sh"

# Clean up deployment directory
rm -rf "$DEPLOY_DIR" 