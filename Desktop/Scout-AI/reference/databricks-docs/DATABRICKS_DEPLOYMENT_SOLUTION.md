# Marketing AI Hub: Databricks Apps Deployment Solution

This document provides the solution to the Databricks Apps deployment issues we encountered and explains the approach that works reliably for deploying React applications to Databricks Apps.

## Root Cause Analysis

After extensive testing, we identified the following issues causing deployment failures:

1. **Node.js Dependency Conflicts**: The primary issue was with Node.js dependencies, specifically the `chokidar` package:
   ```
   npm error ENOTEMPTY: directory not empty, rename '/app/python/source_code/node_modules/chokidar' -> '/app/python/source_code/node_modules/.chokidar-EJPfMtke'
   ```

2. **Package Installation Errors**: Databricks Apps environment has specific package version requirements and conflicts with newer versions.

3. **Large Files**: RTF files in the project exceeded size limits.

4. **Directory Path Handling**: The HTTP server needs special handling for root paths to avoid the "Is a directory" error:
   ```
   500 Server Error
   [Errno 21] Is a directory: 'react_build'
   ```

## Successful Deployment Solution

Our successful approach has two key components:

1. **Zero Dependencies**: Using only the Python standard library with no external dependencies
2. **Pre-built React**: Separating the React build process from the deployment
3. **Explicit Path Handling**: Special handling for root paths and directories

### Implementation

We created a pure Python HTTP server using the standard library that:
- Has zero external dependencies (no Flask, no Gunicorn, etc.)
- Serves pre-built React files statically
- Properly handles MIME types and routing for SPA applications
- Provides simple API endpoints for health checks and metadata
- Explicitly handles the root path to serve index.html

This approach completely bypasses all dependency issues by:
1. Not using any npm packages during deployment
2. Not requiring Python package installation
3. Using only code embedded directly in the app.yaml file
4. Explicit file handling rather than directory access

## Deployment Scripts

We've created several deployment scripts, with increasing levels of functionality:

1. `deploy_embedded_server.sh` - Basic HTTP server with no dependencies
2. `deploy_nodejs_fix.sh` - Simple Flask server that excludes node_modules
3. `deploy_react_with_embedded_server.sh` - Full solution that serves React app with zero dependencies
4. `fix_error.sh` - Enhanced version that fixes the directory handling issue

### Recommended Script: fix_error.sh

This script:
- Creates a clean deployment directory
- Uses pure Python HTTP server (no dependencies)
- Explicitly handles the root path to serve index.html directly
- Configures proper MIME types for React assets
- Handles SPA routing (returning index.html for client-side routes)
- Copies the pre-built React app from react_build/
- Adds a .databricksignore file to exclude problematic files
- Deploys to a new workspace path each time

## Key Fixes for Common Errors

### 1. Solving the "Is a directory" Error

The key fix for the `[Errno 21] Is a directory: 'react_build'` error is to explicitly handle the root path:

```python
# Always serve index.html for the root path
if self.path == "/" or self.path == "":
    try:
        with open("react_build/index.html", "rb") as f:
            content = f.read()
            self.send_response(200)
            self.send_header("Content-type", "text/html")
            self.end_headers()
            self.wfile.write(content)
        return
    except Exception as e:
        print(f"Error serving index.html: {e}")
        self.send_error(500, f"Error: {str(e)}")
        return
```

### 2. Fixing Node.js Dependency Issues

Include a `.databricksignore` file to exclude node_modules:
```
node_modules/
node_modules/**
*.rtf
**/*.rtf
**/rtf/
```

## Step-by-Step Deployment Process

1. **Build React App Locally**
   ```bash
   npm run build
   ```
   This creates a `react_build` directory with static assets.

2. **Deploy to Databricks Apps**
   ```bash
   ./fix_error.sh
   ```
   This deploys the pre-built React app with a zero-dependency Python HTTP server.

## Key Insights for Future Deployments

1. **Separate Build from Deploy**: Always build React apps locally, not in the Databricks environment
2. **Avoid Node.js Dependencies**: Never include node_modules in the deployment
3. **Use Pure Python**: Standard library HTTP server is the most reliable approach
4. **Exclude Large Files**: Use .databricksignore to exclude RTF files and other large assets
5. **Fresh Workspace Path**: Deploy to a new workspace path each time to avoid conflicts
6. **Explicit Path Handling**: Always explicitly handle the root path to avoid directory errors

## Testing & Validation

We've confirmed this approach works by successfully deploying:
1. A minimal test app with just HTML
2. The Marketing AI Hub app with full React build
3. Multiple versions with different configurations

All deployments with this approach have been successful, confirming that avoiding Node.js dependencies and using only the Python standard library with proper path handling is the key to reliable Databricks Apps deployments.

## Conclusion

For reliable React app deployments to Databricks Apps:

1. Build your React app locally (`npm run build`)
2. Use the pure Python standard library HTTP server with explicit path handling
3. Deploy with the `fix_error.sh` script

This approach ensures consistent, reliable deployments without dependency conflicts or installation errors. 