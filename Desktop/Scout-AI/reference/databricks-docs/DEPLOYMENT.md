# Marketing AI Hub - Deployment Guide

This document outlines the deployment process for the Square Marketing AI Hub using Cloud CD and SKI.

## 📋 Prerequisites Checklist

### Required Setup
- [ ] **Registry Application**: Ensure app is registered in Square's application registry
- [ ] **Cloud CD Onboarding**: Application needs to be onboarded with Cloud CD
- [ ] **SKI Onboarding**: Application needs to be onboarded to SKI infrastructure
- [ ] **ECR Repository**: Ensure ECR repository exists for Docker images
- [ ] **Configuration Repository**: Use existing `ccd-mkt-ai-hub` configuration repository

## 🏗️ Files Created for Deployment

### Source Code Repository (This Repo)
- **Dockerfile**: Multi-stage build for production deployment
- **nginx.conf**: Nginx configuration for SPA routing and security
- **kochiku.yml**: Build configuration for Kochiku CI/CD
- **.dockerignore**: Optimize Docker build performance
- **package.json**: Added deployment scripts

### Configuration Repository (ccd-mkt-ai-hub)
The existing `ccd-mkt-ai-hub` repository should contain:
- **ski/deployment.yaml.template**: Kubernetes deployment manifest
- **ski/service.yaml.template**: Kubernetes service manifest  
- **env.yaml**: Environment-specific configuration
- **README.md**: Configuration repository documentation

## 🚀 Deployment Steps

### 1. Verify Application Registration
```bash
# Check if app exists in registry
# Contact #cloud-cd if app name doesn't match kochiku.yml artifact name
```

### 2. Test Docker Build Locally
```bash
# Build Docker image
yarn docker:build

# Test container locally
yarn docker:run

# Test health endpoint
yarn docker:test
```

### 3. Update Configuration Repository
```bash
# Clone existing repository
git clone git@github.com:squareup/ccd-mkt-ai-hub.git
cd ccd-mkt-ai-hub

# Generate SKI boilerplate (if not already done)
sq new ski

# Copy example files from k8s-example/ directory
cp ../mkt-ai-hubv2/k8s-example/deployment.yaml.template ski/
cp ../mkt-ai-hubv2/k8s-example/service.yaml.template ski/
cp ../mkt-ai-hubv2/k8s-example/env.yaml.example ./env.yaml

# Commit and push to the ccd-mkt-ai-hub repo
git add .
git commit -m "Add SKI deployment configuration for mkt-ai-hub"
git push origin main
```

### 4. Configure Templates
```bash
# Test template rendering
sq ccd templator -a mkt-ai-hub -e staging -r us-west-2

# Verify rendered output
ls rendered-mkt-ai-hub-staging-us-west-2/
```

### 5. Test Local Deployment
```bash
# Apply to staging for testing
sq ski apply -a mkt-ai-hub -e staging -r us-west-2
```

### 6. Deploy to Production
Once staging is verified, merge to main branch to trigger production deployment.

## 🔧 Environment Variables

### Build Time (Vite)
- `NODE_ENV`: production
- `VITE_APP_NAME`: "Square Marketing AI Hub"
- `VITE_APP_VERSION`: "2.0"

### Runtime (Kubernetes)
- `ENVIRONMENT`: deployment environment (development/staging/production)
- `REGION`: AWS region (us-west-2/us-east-1)

## 📊 Resource Configuration

### Container Resources
- **CPU Request**: 100m
- **CPU Limit**: 200m  
- **Memory Request**: 128Mi
- **Memory Limit**: 256Mi

### Replica Counts
- **Development**: 1 replica
- **Staging**: 2 replicas
- **Production**: 3 replicas

## 🏥 Health Checks

The application includes:
- **Liveness Probe**: `/health` endpoint
- **Readiness Probe**: `/health` endpoint  
- **Docker Health Check**: Built into container

## 🆘 Troubleshooting

### Common Issues
1. **Build Artifacts Mismatch**: If kochiku.yml artifact name doesn't match app name, contact #cloud-cd
2. **ECR Permissions**: Ensure proper ECR repository permissions
3. **Template Rendering**: Use `sq ccd templator` to debug template issues
4. **SKI Namespace**: Verify namespace creation and permissions

### Support Channels
- **#cloud-cd**: Cloud CD support and questions
- **#ski**: SKI infrastructure support
- **go/ski-onboarding**: SKI onboarding documentation
- **go/kube-crash-course**: Kubernetes learning resources

## 📚 Next Steps

1. **Contact #cloud-cd** to verify application onboarding status
2. **Update ccd-mkt-ai-hub** configuration repository with template files
3. **Set up ECR repository** and permissions
4. **Configure env.yaml** with proper image SHAs
5. **Test deployment** in staging environment
6. **Deploy to production** via main branch merge

## 🔐 Security Considerations

- Static assets cached for 1 year with immutable headers
- Security headers implemented (X-Frame-Options, X-Content-Type-Options, etc.)
- HTML files served with no-cache headers
- Nginx version hidden for security

---

For questions about this deployment setup, contact the Marketing AI team or consult the Cloud CD documentation. 