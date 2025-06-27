#!/bin/bash

echo "🚀 Databricks Deployment Script for Marketing AI Hub"
echo "=================================================="

# Configuration
WORKSPACE_PATH="/Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub_2025_05_09-19_45/dash-hello-world-app"
APP_NAME="marketing-ai-hub"

# Check if databricks CLI is available
if ! command -v databricks &> /dev/null; then
    echo "❌ Databricks CLI is not installed or not in PATH"
    echo "Please install the Databricks CLI first:"
    echo "pip install databricks-cli"
    exit 1
fi

# Ensure build is up to date
echo "🔨 Ensuring React app is built..."
if [ ! -d "dist" ]; then
    echo "📦 Building React application..."
    yarn build
fi

if [ ! -f "dist/index.html" ]; then
    echo "❌ Build failed! dist/index.html not found."
    echo "Please run 'yarn build' manually and check for errors."
    exit 1
fi

echo "✅ Build verified successfully!"
echo ""

# Show deployment plan
echo "📋 Deployment Plan:"
echo "   Source: $(pwd)"
echo "   Target: $WORKSPACE_PATH"
echo "   App Name: $APP_NAME"
echo ""

# Ask for confirmation
read -p "🤔 Proceed with deployment? (y/n): " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Deployment cancelled."
    exit 1
fi

echo ""
echo "🚀 Starting deployment process..."
echo ""

# Step 1: Sync files
echo "📤 Step 1: Syncing files to Databricks workspace..."
echo "Command: databricks sync . $WORKSPACE_PATH"
echo ""

# Check if user wants to run sync automatically or manually
read -p "🔄 Run sync automatically? (y/n): " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "Syncing files..."
    if databricks sync . "$WORKSPACE_PATH"; then
        echo "✅ Files synced successfully!"
    else
        echo "❌ Sync failed! Please check your Databricks configuration."
        exit 1
    fi
else
    echo "📋 Please run this command manually:"
    echo "databricks sync --watch . $WORKSPACE_PATH"
    echo ""
    read -p "Press Enter when sync is complete..." -r
fi

echo ""

# Step 2: Deploy application
echo "🏗️  Step 2: Deploying application..."
echo "Command: databricks apps deploy $APP_NAME --source-code-path $WORKSPACE_PATH"
echo ""

read -p "🚀 Deploy now? (y/n): " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "Deploying application..."
    if databricks apps deploy "$APP_NAME" --source-code-path "$WORKSPACE_PATH"; then
        echo ""
        echo "🎉 Deployment completed successfully!"
        echo ""
        echo "📋 Post-deployment checklist:"
        echo "✅ Files synced to workspace"
        echo "✅ Application deployed"
        echo ""
        echo "🔍 Next steps:"
        echo "1. Check the Databricks Apps console for deployment status"
        echo "2. Test the health endpoint: /health"
        echo "3. Verify all React routes work correctly"
        echo ""
        echo "🏥 Health check: curl -s https://your-app-url/health"
    else
        echo "❌ Deployment failed! Please check the Databricks logs."
        exit 1
    fi
else
    echo "📋 Please run this command manually:"
    echo "databricks apps deploy $APP_NAME --source-code-path $WORKSPACE_PATH"
fi

echo ""
echo "✨ Deployment script completed!" 