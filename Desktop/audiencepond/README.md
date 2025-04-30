# Audience Pond

A lightweight web application for building SQL queries through a drag-and-drop interface.

## Local Development

1. Create a Python virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: .\venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the development server:
```bash
python app.py
```

4. Visit http://localhost:8080 in your browser

## Deployment to Databricks App

1. Ensure you have the Databricks CLI installed and configured

2. Deploy the app:
```bash
databricks apps deploy
```

3. The app will be available at the URL provided by Databricks

## Project Structure

- `/static` - Static files including the main index.html
- `app.py` - Flask application for serving the web app
- `config.yml` - Databricks App configuration
- `requirements.txt` - Python dependencies

## Dependencies

- Flask - Web framework
- Gunicorn - WSGI HTTP Server