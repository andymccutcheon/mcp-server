# Quick Deployment Commands Reference

## Automated Deployment (Recommended)

```bash
chmod +x databricks-deploy.sh
./databricks-deploy.sh
```

## Manual Deployment Commands

### 1. Build React App
```bash
yarn build
```

### 2. Sync Files to Databricks
```bash
databricks sync --watch . /Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub_2025_05_09-19_45/dash-hello-world-app
```

### 3. Deploy Application
```bash
databricks apps deploy marketing-ai-hub --source-code-path /Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub_2025_05_09-19_45/dash-hello-world-app
```

## File Sync During Development

Keep files synced during active development:
```bash
# Run this in a separate terminal window
databricks sync --watch . /Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub_2025_05_09-19_45/dash-hello-world-app
```

## Local Testing
```bash
yarn build && python app.py
```

## Health Check (Post-Deployment)
```bash
curl -s https://your-app-url/health
```

## Configuration Variables

- **Workspace Path**: `/Workspace/Users/amccutcheon@squareup.com/databricks_apps/marketing-ai-hub_2025_05_09-19_45/dash-hello-world-app`
- **App Name**: `marketing-ai-hub`
- **Health Endpoint**: `/health`
- **Local Port**: `8080`

## Prerequisites

- ✅ Databricks CLI installed: `pip install databricks-cli`
- ✅ React app built: `yarn build`
- ✅ All required files present: `app.py`, `app.yaml`, `requirements.txt`, `dist/` 