#!/bin/bash

echo "🧹 Preparing clean Databricks deployment..."

# Create backup directory
mkdir -p deployment_backup

# Move Node.js files that trigger unwanted builds
echo "Moving Node.js config files..."
mv yarn.lock deployment_backup/ 2>/dev/null
mv package.json deployment_backup/ 2>/dev/null
mv package-lock.json deployment_backup/ 2>/dev/null
mv vite.config.ts deployment_backup/ 2>/dev/null
mv tsconfig.json deployment_backup/ 2>/dev/null
mv tailwind.config.js deployment_backup/ 2>/dev/null
mv postcss.config.js deployment_backup/ 2>/dev/null

# Move source directories
echo "Moving development directories..."
mv src/ deployment_backup/ 2>/dev/null
mv public/ deployment_backup/ 2>/dev/null
mv node_modules/ deployment_backup/ 2>/dev/null

# Move documentation and scripts
echo "Moving documentation and scripts..."
mv README.md deployment_backup/ 2>/dev/null
mv databricks/ deployment_backup/ 2>/dev/null
mv design-docs/ deployment_backup/ 2>/dev/null
mv ultra_simple_deploy.sh deployment_backup/ 2>/dev/null
mv preview.sh deployment_backup/ 2>/dev/null
mv css_inspection.js deployment_backup/ 2>/dev/null

# Move system files
echo "Moving system files..."
mv .DS_Store deployment_backup/ 2>/dev/null

# Move duplicate build folders
echo "Moving duplicate build folders..."
mv react_build/ deployment_backup/ 2>/dev/null
mv react_build_backup/ deployment_backup/ 2>/dev/null
mv full/ deployment_backup/ 2>/dev/null
mv index.html deployment_backup/ 2>/dev/null  # Root index.html (we use static/index.html)

echo "✅ Clean deployment directory prepared!"
echo ""
echo "📁 Files remaining for deployment:"
ls -la
echo ""
echo "🚀 Ready to deploy with:"
echo "   databricks sync . /Workspace/Users/amccutcheon@squareup.com/databricks_apps/ai-hub-clean"
echo "   databricks apps deploy ai-hub-staging --source-code-path /Workspace/Users/amccutcheon@squareup.com/databricks_apps/ai-hub-clean" 