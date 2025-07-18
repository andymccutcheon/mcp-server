# Databricks Deployment Troubleshooting Guide

## Current Issue
We're encountering an issue with deploying the Marketing AI Hub app to Databricks. The app shows the "Coming Soon" page despite the `SHOW_COMING_SOON` flag being set to `false` in the source code. Additionally, we're facing deployment errors.

## Common Databricks Deployment Issues

### 1. Node.js Dependencies Problems
The error logs show issues with Node.js dependencies:

```
npm error ENOTEMPTY: directory not empty, rename '/app/python/source_code/node_modules/chokidar' -> '/app/python/source_code/node_modules/.chokidar-EJPfMtke'
```

This is a common Node.js error when there are file system conflicts during package installation.

### 2. Package Installation Failures
The logs show errors installing packages:
```
Error installing packages. Please check /logz for more details
```

### 3. Path Issues
Ensure that the target path is correct and accessible:
```
/Workspace/Users/amccutcheon@squareup.com/databricks_apps/andy-test-app_07092045
```

## Solutions

### Approach 1: Minimal Deployment
We've created a minimal deployment with:
- No Node.js dependencies
- A simple Flask application
- Minimal requirements.txt
- Clean app.yaml configuration

To deploy this minimal version:
```bash
chmod +x minimal_deploy.sh
./minimal_deploy.sh
```

This should verify if the issue is with the application code or with the deployment environment.

### Approach 2: Static File Deployment
If the minimal Flask app still fails, try deploying only static files:
1. Create a simple HTML/CSS/JS file
2. Use a Python HTTP server to serve them
3. Deploy with no external dependencies

### Approach 3: Contact Databricks Support
If both approaches fail, there might be issues with:
- Permissions on the Databricks workspace
- Databricks environment configuration
- Networking/connectivity issues
- Workspace quota limitations

Provide Databricks support with:
1. Complete error logs
2. Details of the deployment attempts
3. The target workspace path
4. Any recent changes to permissions or configuration

### The "Coming Soon" Issue

If deployment succeeds but the app still shows the "Coming Soon" page, consider:

1. **Flag Misinterpretation**: The flag might be read differently in production vs. development
2. **Build Process Issue**: The flag setting might be overridden during build
3. **Caching**: Browsers or Databricks might cache the old version
4. **Incorrect Import Path**: The flag might be imported from the wrong location
5. **Environment Variables**: Check if environment variables are overriding the flag

## Next Steps

1. Deploy the minimal app to verify basic Databricks connectivity
2. If successful, gradually add components to identify the problematic element
3. Check permissions on the Databricks workspace
4. Request logs from the Databricks administrator
5. Consider setting the flag as an environment variable in app.yaml

## Emergency Option

If urgent access to the deployed app is needed, consider a "nuclear" override approach:
1. Use JavaScript to forcibly override the SHOW_COMING_SOON flag at runtime
2. Implement CSS to hide the Coming Soon components
3. Add a DOM observer to remove Coming Soon elements when they appear

This should be considered a temporary solution until the root cause is identified. 