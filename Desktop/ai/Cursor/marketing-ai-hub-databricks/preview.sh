#!/bin/bash

echo "🌐 Starting local preview server..."
echo "📍 URL: http://localhost:8080"
echo ""
echo "💡 Press Ctrl+C to stop the server"
echo ""

cd react_build && python3 -m http.server 8080 