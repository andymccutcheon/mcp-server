#!/bin/bash

# Deploy Scout AI to Databricks Apps (Stage Environment)
# Based on reference/reference-doc-deployment-debugging.md

# Exit on error
set -e

# Variables
STAGE_DIR="stage-deploy"
WORKSPACE_PATH="/Workspace/Users/amccutcheon@squareup.com/scout-ai-stage"
APP_NAME="scout-stage"

echo "🚀 Starting Scout AI deployment (Stage)"
echo "-------------------------------------"

# Step 1: Build React frontend
echo "📦 Building React frontend..."
cd frontend
npm run build
cd ..

# Step 2: Create clean deployment directory
echo "🧹 Creating clean deployment directory..."
mkdir -p $STAGE_DIR

# Copy static files from React build
echo "🎨 Copying static assets..."
if [ -d "frontend/dist" ]; then
  mkdir -p $STAGE_DIR/static
  cp -r frontend/dist/* $STAGE_DIR/static/
else
  echo "⚠️ Build directory not found! Make sure React build was successful."
  exit 1
fi

# Check for Node.js files that might trigger unwanted build
echo "🔍 Checking for Node.js files that could trigger unwanted builds..."
if [ -f "$STAGE_DIR/package.json" ] || [ -d "$STAGE_DIR/node_modules" ]; then
  echo "⚠️ Found Node.js files that could trigger unwanted builds. Removing them..."
  rm -f $STAGE_DIR/package.json
  rm -rf $STAGE_DIR/node_modules
fi

# Step 4: Deploy to Databricks
echo "☁️ Deploying to Databricks Apps..."
echo "- Syncing files to workspace..."
cd $STAGE_DIR
databricks sync --full . $WORKSPACE_PATH

echo "- Deploying app from workspace..."
databricks apps deploy $APP_NAME --source-code-path $WORKSPACE_PATH

echo "✅ Deployment complete!"
echo "-------------------------------------"
echo "App URL: https://scout-stage-2736046192934091.aws.databricksapps.com" 