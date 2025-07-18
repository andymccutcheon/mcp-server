# Marketing AI Hub: Databricks Deployment Fix (July 15, 2025)

## Problem Summary

We encountered persistent deployment failures when deploying our React application to Databricks Apps. The primary error message was:

```
Error: failed to reach SUCCEEDED, got FAILED: App process did not start within 10 minutes.
```

After extensive troubleshooting, we identified that the presence of Node.js files (`package.json`, `node_modules/`, etc.) in the deployment directory was causing Databricks to automatically attempt a Node.js build process, which would conflict with our approach of serving pre-built React files via Flask.

## Root Cause Analysis

1. **Node.js Detection**: Databricks automatically detects `package.json` and attempts to run `npm install` + `npm run build`
   - This conflicts with our approach of serving pre-built React static files
   - The build process would hang on Node.js dependency conflicts (particularly with `chokidar` package)

2. **Large File Transfers**: Syncing the entire project (including `node_modules/`) caused lengthy uploads
   - The `node_modules` directory contains thousands of files that aren't needed for runtime

3. **Directory Path Handling**: Flask had issues with default path handling when configured incorrectly
   - Some paths in the app.py referenced `react_build/` instead of `static/`

## Solution: Clean Deployment Process

We created a clean deployment process that completely separates the development environment from the Databricks deployment files:

1. **Separation of Development and Deployment**:
   - Development continues in the main project directory with full React tooling
   - Deployment uses a separate clean directory with only required runtime files

2. **Essential Files Only**:
   - `app.py` - Flask server that serves static React files
   - `app.yaml` - Databricks configuration for process execution
   - `requirements.txt` - Pinned Python dependencies
   - `static/` - Directory containing built React files

3. **Automated Deployment Script**:
   - Created `deploy-stage.sh` script that handles the entire deployment process
   - Builds React, creates clean directory, syncs to Databricks, and deploys

## Deployment Script Details

The `deploy-stage.sh` script performs the following steps:

1. **React Build**: Runs `npm run build` to generate optimized static files
2. **Clean Directory Creation**: Creates a fresh deployment directory without development files
3. **File Copying**: Copies only the required files for deployment
4. **Static Files Detection**: Smart detection of build output location (`build/`, `dist/`, or `static/`)
5. **Node.js File Detection**: Checks for and removes any Node.js files that might trigger unwanted builds
6. **Databricks Sync**: Uses `databricks sync` to upload only the required files
7. **App Deployment**: Deploys the app using the cleaned directory

## Flask Application Configuration

We updated `app.py` to properly serve static files from the `static/` directory:

```python
app = Flask(__name__, static_folder="static")

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    # If an asset file is requested and exists, serve it from the static folder
    if path and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    # Otherwise, serve the main index.html (React entry point)
    return send_from_directory(app.static_folder, 'index.html')
```

## Databricks Configuration

We updated `app.yaml` to use the correct command format:

```yaml
command:
  - python
  - app.py
```

And pinned Flask version in `requirements.txt`:

```
Flask==3.0.3
```

## Deployment Process

For successful deployment, use this process:

1. **Keep Development Environment Intact**:
   - Continue development with full React tooling in the main project directory
   - Run `npm run dev` for local testing

2. **Deploy Using the Script**:
   ```bash
   ./deploy-stage.sh
   ```

3. **Alternative Manual Process**:
   ```bash
   # Create clean directory
   mkdir ~/databricks-deploy-clean
   
   # Copy only essential files
   cp app.py app.yaml requirements.txt ~/databricks-deploy-clean/
   cp -r static/ ~/databricks-deploy-clean/
   
   # Deploy from clean directory
   cd ~/databricks-deploy-clean
   databricks sync . /Workspace/Users/username@domain.com/databricks_apps/app-path
   databricks apps deploy app-name --source-code-path /Workspace/Users/username@domain.com/databricks_apps/app-path
   ```

## Lessons Learned

1. **Separation of Concerns**: Development environments and deployment artifacts should be clearly separated
2. **Minimal Deployment**: Only deploy files that are absolutely necessary for runtime
3. **Node.js Conflicts**: Databricks has specific behavior when it detects Node.js files
4. **Clean Directory**: Using a fresh directory for deployment avoids hidden files or state
5. **Automation**: Scripting the deployment process ensures consistency and reliability

## Next Steps

1. **CI/CD Integration**: Integrate this deployment process into CI/CD pipelines
2. **Environment Variables**: Add support for environment-specific configuration
3. **Secret Management**: Implement secure handling of secrets and API keys
4. **Documentation**: Update team documentation with this deployment approach

---

*This document was created on July 15, 2025 to document the successful resolution of deployment issues for the Marketing AI Hub Databricks application.*
