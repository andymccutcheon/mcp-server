# Marketing AI Hub - Databricks Flask App

A comprehensive marketing analytics and AI platform built as a Databricks App using Flask, with a React/Tailwind frontend.

## 🚀 Features

- **Interactive Dashboard**: Modern React/Tailwind CSS frontend
- **User Authentication**: Integrated with Databricks OAuth
- **Serverless Architecture**: Built on Databricks serverless infrastructure  
- **Secure Access**: Enterprise-grade security with Unity Catalog governance
- **Scalable**: Automatic resource management and scaling
- **Full Stack**: Flask backend serving React frontend

## 📋 Prerequisites

- Databricks workspace with Apps support
- Python 3.11+
- Node.js 18+ and Yarn (for frontend development)
- Databricks CLI v0.229.0+
- Access to serverless compute region

## 🏗️ Project Structure

```
marketing-ai-hub-databricks/
├── app.py                 # Flask backend (serves React build)
├── app.yaml              # Databricks App configuration  
├── requirements.txt      # Python dependencies
├── src/                  # React source code
├── public/               # React public assets
├── react_build/          # Built React app (served by Flask)
├── package.json          # Node.js dependencies
├── tailwind.config.js    # Tailwind CSS configuration
├── vite.config.ts        # Vite build configuration
├── tsconfig.json         # TypeScript configuration
├── databricks/           # Databricks deployment docs
├── design-docs/          # Project documentation
└── README.md            # This file
```

## 🔧 Configuration

### app.yaml
The `app.yaml` file contains the Databricks App configuration:
- Command to run the Flask app
- Environment variables
- OAuth permissions
- Health check settings
- Resource declarations (commented examples)

### Environment Variables
- `FLASK_APP`: Set to `app.py`
- `FLASK_ENV`: Set to `production`
- `PORT`: App port (default: 8080)
- `DEBUG`: Debug mode (default: false)

## 🚀 Development Workflow

### Frontend Development
```bash
# Install Node.js dependencies
yarn install

# Start React development server
yarn dev

# Build React app for production
yarn build
# This updates the react_build/ directory
```

### Backend Development
```bash
# Install Python dependencies
pip install -r requirements.txt

# Run Flask app locally (serves built React app)
python app.py
# Access at http://localhost:8080
```

### Full Stack Development
```bash
# Option 1: Build React, then run Flask
yarn build && python app.py

# Option 2: Run React dev server alongside Flask (different ports)
# Terminal 1: yarn dev (React at :5173)
# Terminal 2: python app.py (Flask at :8080)
```

## 📤 Deployment to Databricks

### Quick Deployment
Use the automated deployment script:

```bash
# Deploy with one command
./deploy.sh
```

### Manual Deployment
For manual control, deploy only the essential files:

```bash
# Build React app first (if needed)
yarn build

# Create clean deployment directory
mkdir -p /tmp/clean-deploy
cp app.py app.yaml requirements.txt /tmp/clean-deploy/
cp -r react_build /tmp/clean-deploy/

# Upload to Databricks
cd /tmp/clean-deploy
databricks workspace import-dir . /Workspace/Users/your-email@company.com/databricks_apps/marketing-ai-hub --overwrite

# Deploy the app
databricks apps deploy marketing-ai-hub --source-code-path /Workspace/Users/your-email@company.com/databricks_apps/marketing-ai-hub
```

**Important:** Only deploy these essential files to avoid conflicts:
- `app.py` (Flask backend)
- `app.yaml` (Databricks configuration)  
- `requirements.txt` (Python dependencies)
- `react_build/` (built React frontend)

**Do NOT upload:** Node.js files (package.json, yarn.lock, node_modules), React source files (src/, public/), or build configs.

## 🔐 Authentication & Headers

The Flask app automatically handles Databricks OAuth and extracts user information from headers:

- `X-Forwarded-User`: User identifier
- `X-Forwarded-Preferred-Username`: Username  
- `X-Forwarded-Email`: User email
- `X-Real-Ip`: Client IP address
- `X-Request-Id`: Request UUID

## 🛠️ API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Serves React app |
| `/assets/*` | GET | React app assets |
| `/health` | GET | Health check |
| `/api/user` | GET | User information JSON |
| `/api/headers` | GET | Debug headers (development) |

## 🔌 Integration Points

The app is prepared for integration with:

- **SQL Warehouses**: For data querying and analytics
- **Model Serving**: For AI/ML model deployment
- **Unity Catalog**: For data governance
- **Secrets**: For secure credential management
- **Volumes**: For data storage

Uncomment and configure resources in `app.yaml` as needed.

## 🎨 Frontend Architecture

- **React 18+** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for fast development and building
- **React Router** for client-side routing
- **Responsive design** for all devices

## 📊 Development Tips

### Building for Production
Always build the React app before deploying:
```bash
yarn build
```

### Local Testing
Test the full stack locally:
```bash
yarn build && python app.py
```

### Debugging
- Use `/api/headers` endpoint to debug authentication
- Check Flask logs for backend issues
- Use browser dev tools for frontend debugging

## 🐛 Troubleshooting

- **App won't start**: Check logs in Databricks Apps UI
- **Authentication issues**: Verify OAuth scopes in app.yaml
- **React not loading**: Ensure `react_build/` exists and is current
- **Flask import errors**: Install requirements with `pip install -r requirements.txt`
- **Build failures**: Check Node.js version and dependencies

## 📄 License

This project is configured for use with Databricks Apps platform.

## Marketing AI Hub - Databricks

A comprehensive platform for exploring and utilizing AI tools for marketing purposes.

### Features

- **Tool Discovery**: Browse and search through available AI tools for marketing
- **Documentation**: Access detailed documentation for each tool
- **Favorites**: Save your most-used tools for quick access
- **AI Requests Intake**: Submit requests for new AI tools or features (now with Google Forms integration!)

### New: Google Forms Integration

The AI Requests Intake form now integrates with Google Forms, providing:
- Reliable data storage in Google Sheets
- Improved analytics and tracking
- Direct access to submissions via Google Forms

To configure the Google Forms integration:
1. See [GOOGLE_FORMS_SETUP.md](./GOOGLE_FORMS_SETUP.md) for detailed instructions
2. A demo form is available for testing at [GOOGLE_FORM_DEMO.md](./GOOGLE_FORM_DEMO.md)

### Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Project Structure

- `src/`: Source code
  - `components/`: React components
  - `data/`: Content and data files
  - `utils/`: Utility functions, including the new Google Forms service

### Deployment

This project can be deployed on Databricks, AWS, or any platform that supports static React apps.

### License

Internal use only. All rights reserved.
