# Scout AI - Intelligent Localization Application

Scout AI is an intelligent localization tool that helps adapt content for international audiences while maintaining brand voice and cultural relevance.

## Features

- Multi-language support with 12 regional variants
- Real-time streaming localization with AI
- Quality validation reports
- Glass morphism UI design
- Responsive layout for all devices

## Project Structure

This application consists of:

- React frontend with Tailwind CSS styling
- Flask API backend
- Integration with OpenAI Assistant API

## Development Setup

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend development server will start at http://localhost:5173 with API proxying to the backend.

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Set up Python virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start development server
python app.py
```

The Flask API server will start at http://localhost:5000.

## Production Deployment

For production deployment to Databricks Apps:

```bash
# Build frontend
cd frontend
npm run build

# Deploy to Databricks Apps
cd ..
./deploy-stage.sh
```

## Technology Stack

- **Frontend**: React, Tailwind CSS
- **Backend**: Flask, OpenAI Assistant API
- **Deployment**: Databricks Apps

## License

ISC 