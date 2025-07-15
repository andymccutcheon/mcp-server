#!/bin/bash

echo "🔄 Restoring files after deployment..."

if [ ! -d "deployment_backup" ]; then
    echo "❌ No deployment_backup directory found!"
    exit 1
fi

# Restore all files from backup
echo "Restoring files..."
mv deployment_backup/* . 2>/dev/null
mv deployment_backup/.* . 2>/dev/null

# Remove empty backup directory
rmdir deployment_backup 2>/dev/null

echo "✅ All files restored!"
echo "📁 Directory contents:"
ls -la 