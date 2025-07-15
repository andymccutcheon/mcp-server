# Marketing AI Hub Deployment Quick Reference

This is a quick reference guide for deploying the Marketing AI Hub to Databricks Apps. For detailed information, see [DATABRICKS_DEPLOYMENT_GUIDE.md](./DATABRICKS_DEPLOYMENT_GUIDE.md).

## Prerequisites

1. Databricks CLI installed and configured
2. Access to the Marketing AI Hub repository
3. React build completed (for full deployment)

## Quick Deploy Commands

### Staging Environment

```bash
# Deploy minimal version (most reliable)
./deploy_app.sh --environment staging --mode minimal

# Deploy with Flask and minimal dependencies
./deploy_app.sh --environment staging --mode flask
```

### Production Environment

```bash
# Deploy full version
./deploy_app.sh --environment production --mode full

# Deploy minimal version if full deployment fails
./deploy_app.sh --environment production --mode minimal
```

## Common Issues & Quick Fixes

| Issue | Quick Fix |
|-------|-----------|
| Dependency installation errors | Use `--mode minimal` to avoid dependencies |
| Workspace path not found | Use a new timestamp in the path or create it first |
| Large file errors | Add problematic files to .databricksignore |
| App name too long | Use shorter app names (under 30 chars) |

## Viewing Your Deployed App

After successful deployment, your app will be available at:

```
https://[APP-NAME]-2736046192934091.aws.databricksapps.com
```

Where `[APP-NAME]` is:
- `mkt-ai-hub` for deployments using the default app name
- Or the custom name you provided with `--app-name`

## Checking Deployment Status

```bash
# Check app status
databricks apps list | grep "mkt-ai-hub"

# Get more details about your app
databricks apps get mkt-ai-hub
```

## Need Help?

If you encounter issues during deployment, try:

1. Start with the minimal deployment mode
2. Check deployment logs using `databricks apps logs mkt-ai-hub`
3. Verify workspace paths and app names
4. See the detailed deployment guide for more information

Remember: The `minimal` mode with the Python standard library HTTP server is the most reliable deployment option. 