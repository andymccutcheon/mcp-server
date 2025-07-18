#!/bin/bash

# Deploy Scout AI to Databricks Apps (Production Environment)
# Based on reference/reference-doc-deployment-debugging.md

# Exit on error
set -e

# Variables
PROD_DIR="prod-deploy"
WORKSPACE_PATH="/Workspace/Users/amccutcheon@squareup.com/databricks_apps/scout-prod"
APP_NAME="scout-prod"

echo "🚀 Starting Scout AI deployment (Production)"
echo "-------------------------------------"

# Step 1: Build React frontend
echo "📦 Building React frontend..."
cd frontend
npm run build
cd ..

# Step 2: Create clean deployment directory
echo "🧹 Creating clean deployment directory..."
rm -rf $PROD_DIR
mkdir -p $PROD_DIR

# Step 3: Copy only required files
echo "📄 Copying required files..."
cp backend/app.py $PROD_DIR/
cp backend/requirements.txt $PROD_DIR/

# Create app.yaml file
cat > $PROD_DIR/app.yaml << EOF
name: Scout AI Localization
command:
  - python
  - app.py
service_principal_name: databricks-job
EOF

# Copy static files from React build
echo "🎨 Copying static assets..."
if [ -d "frontend/dist" ]; then
  mkdir -p $PROD_DIR/static
  cp -r frontend/dist/* $PROD_DIR/static/
else
  echo "⚠️ Build directory not found! Make sure React build was successful."
  exit 1
fi

# Check for Node.js files that might trigger unwanted build
echo "🔍 Checking for Node.js files that could trigger unwanted builds..."
if [ -f "$PROD_DIR/package.json" ] || [ -d "$PROD_DIR/node_modules" ]; then
  echo "⚠️ Found Node.js files that could trigger unwanted builds. Removing them..."
  rm -f $PROD_DIR/package.json
  rm -rf $PROD_DIR/node_modules
fi

# Step 4: Deploy to Databricks
echo "☁️ Deploying to Databricks Apps..."
echo "- Syncing files to workspace..."
cd $PROD_DIR
databricks sync --full . $WORKSPACE_PATH

echo "- Deploying app from workspace..."
databricks apps deploy $APP_NAME --source-code-path $WORKSPACE_PATH

echo "✅ Deployment complete!"
echo "-------------------------------------"
echo "App URL: https://<databricks-workspace-url>/login?redirect=%2Fapplications%2F$APP_NAME" 