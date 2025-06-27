#!/bin/bash

echo "🚀 Deploying Square Marketing AI Hub to Databricks..."

# Check if yarn is available
if ! command -v yarn &> /dev/null; then
    echo "❌ Yarn is not installed. Please install Yarn first."
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing Node.js dependencies..."
    yarn install
fi

# Build the React application
echo "🔨 Building React application..."
yarn build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Build failed! 'dist' directory not found."
    exit 1
fi

echo "✅ Build completed successfully!"
echo "📁 Built files are in the 'dist' directory"
echo ""
echo "📋 Deployment files ready:"
echo "   - app.py (Flask server) ✅"
echo "   - app.yaml (Databricks config) ✅" 
echo "   - requirements.txt (Python deps) ✅"
echo "   - dist/ (Built React app) ✅"
echo ""

# Optional: Test locally
echo "🧪 Test locally first? (y/n): "
read -r test_local
if [[ $test_local =~ ^[Yy]$ ]]; then
    echo "🚀 Starting local Flask server..."
    echo "📱 Open http://localhost:8080 in your browser"
    echo "⏹️  Press Ctrl+C to stop the server when done testing"
    echo ""
    python app.py
fi

echo ""
echo "🚀 Ready for Databricks deployment!"
echo ""
echo "📤 Step 1: Sync files to Databricks workspace"
echo "databricks sync --watch . /Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub_2025_05_09-19_45/dash-hello-world-app"
echo ""
echo "🏗️  Step 2: Deploy the application"
echo "databricks apps deploy marketing-ai-hub --source-code-path /Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub_2025_05_09-19_45/dash-hello-world-app"
echo ""
echo "💡 Tip: Run these commands in separate terminal windows"
echo "🏥 Health check will be available at: /health" 