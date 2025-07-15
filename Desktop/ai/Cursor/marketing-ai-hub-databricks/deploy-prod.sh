#!/bin/bash

# =============================================
# Marketing AI Hub - Production Deployment Script
# =============================================

# Set terminal colors
BLUE='\033[0;34m'
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Set paths
WORKING_DIR="$PWD"
DEPLOY_DIR="/Users/amccutcheon/Desktop/databricks-deploy"
DATABRICKS_PATH="/Workspace/Users/amccutcheon@squareup.com/marketing-ai-hub-prod"
APP_NAME="marketing-ai-hub"

# Function to log steps
log() {
  echo -e "${BLUE}[$(date '+%Y-%m-%d %H:%M:%S')]${NC} $1"
}

# Function to log success
success() {
  echo -e "${GREEN}[✓] $1${NC}"
}

# Function to log error and exit
error() {
  echo -e "${RED}[✗] ERROR: $1${NC}"
  exit 1
}

# Function to log warning
warning() {
  echo -e "${YELLOW}[!] WARNING: $1${NC}"
}

# Clean start
log "Starting PRODUCTION deployment process..."

# Step 1: Run React build
log "Building React application..."
npm run build || error "React build failed"
success "React build completed"

# Step 2: Prepare deployment directory
log "Preparing deployment directory..."
rm -rf "$DEPLOY_DIR" || warning "Could not remove old deployment directory (may not exist)"
mkdir -p "$DEPLOY_DIR" || error "Failed to create deployment directory"
success "Deployment directory created at $DEPLOY_DIR"

# Step 3: Copy only the necessary files
log "Copying only required files for deployment..."

# Copy app.py (Flask server)
cp "$WORKING_DIR/app.py" "$DEPLOY_DIR/" || error "Failed to copy app.py"

# Copy app.yaml (Databricks config)
cp "$WORKING_DIR/app.yaml" "$DEPLOY_DIR/" || error "Failed to copy app.yaml"

# Copy requirements.txt (Python dependencies)
cp "$WORKING_DIR/requirements.txt" "$DEPLOY_DIR/" || error "Failed to copy requirements.txt"

# Create static directory and copy React build
mkdir -p "$DEPLOY_DIR/static" || error "Failed to create static directory"

# Determine the source of static files (either build/ or dist/ or static/)
if [ -d "$WORKING_DIR/build" ]; then
  SOURCE_DIR="$WORKING_DIR/build"
  log "Found 'build' directory (typical for Create React App)"
elif [ -d "$WORKING_DIR/dist" ]; then
  SOURCE_DIR="$WORKING_DIR/dist"
  log "Found 'dist' directory (typical for Vite)"
elif [ -d "$WORKING_DIR/static" ]; then
  SOURCE_DIR="$WORKING_DIR/static"
  log "Found 'static' directory"
else
  error "Could not find a build output directory (build/, dist/, or static/)"
fi

# Copy all files from the build directory to static/
cp -r "$SOURCE_DIR/"* "$DEPLOY_DIR/static/" || error "Failed to copy static files"
success "All required files copied to deployment directory"

# Step 4: Verify deployment directory
log "Verifying deployment directory structure..."
echo "Files in deployment directory:"
find "$DEPLOY_DIR" -type f | sort
echo ""

# Check for critical files
if [ ! -f "$DEPLOY_DIR/app.py" ] || [ ! -f "$DEPLOY_DIR/app.yaml" ] || [ ! -f "$DEPLOY_DIR/requirements.txt" ]; then
  error "Missing critical files in deployment directory"
fi

if [ ! -f "$DEPLOY_DIR/static/index.html" ]; then
  error "Missing index.html in static directory"
fi

success "Deployment directory verification completed"

# Step 5: Check for problematic Node.js files
log "Checking for problematic Node.js files..."
if find "$DEPLOY_DIR" -name "package*.json" | grep -q .; then
  warning "Found package.json files in deployment directory. These will be removed..."
  find "$DEPLOY_DIR" -name "package*.json" -delete
fi
if find "$DEPLOY_DIR" -name "node_modules" | grep -q .; then
  warning "Found node_modules directory in deployment directory. This will be removed..."
  find "$DEPLOY_DIR" -name "node_modules" -exec rm -rf {} +
fi
success "No problematic Node.js files in deployment"

# Step 6: Clean production directory first
log "Cleaning production directory in Databricks..."
databricks workspace delete "$DATABRICKS_PATH" --recursive || warning "Could not delete existing production directory (may not exist)"
databricks workspace mkdirs "$DATABRICKS_PATH" || error "Failed to create production directory"
success "Production directory cleaned and recreated"

# Step 7: Sync files to Databricks
log "Syncing files to Databricks..."
databricks sync "$DEPLOY_DIR" "$DATABRICKS_PATH" || error "Failed to sync files to Databricks"
success "Files successfully synced to Databricks"

# Step 8: Deploy the app (PRODUCTION)
log "Deploying app to Databricks PRODUCTION..."
databricks apps deploy "$APP_NAME" --source-code-path "$DATABRICKS_PATH" || error "Failed to deploy app to Databricks"
success "App successfully deployed to Databricks PRODUCTION"

# Final success message
echo ""
echo -e "${GREEN}╔═════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║          PRODUCTION DEPLOYMENT SUCCESSFUL       ║${NC}"
echo -e "${GREEN}╚═════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "Your app should be available at the Databricks Apps URL"
echo -e "App name: ${YELLOW}$APP_NAME${NC}"
echo -e "Path: ${YELLOW}$DATABRICKS_PATH${NC}"
echo ""
echo -e "To check status, run: ${YELLOW}databricks apps get $APP_NAME${NC}"
echo -e "To view logs, run: ${YELLOW}databricks apps logs $APP_NAME${NC}"
echo "" 