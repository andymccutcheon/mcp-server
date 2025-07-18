Deployment Guide: React/Tailwind Front-End on Databricks Apps (via Flask)
This guide provides a step-by-step, production-ready approach to deploy a React + Tailwind front-end as a Databricks App using a Flask backend. We focus on the Flask server configuration (serving the static React build) and the required Databricks Apps files to ensure a successful first-time deployment. The React app’s static build output is assumed to reside in a folder named static at the project root (no need to modify the React build itself).
Project Structure and Required Files
Organize your project directory as follows (all files in the root of your app project):
/my-databricks-app/
├── app.py           # Flask application serving the React build
├── app.yaml         # Databricks Apps configuration (startup command, env vars)
├── requirements.txt # Python dependencies for the app
└── static/          # React build output (index.html, JS/CSS assets, etc.)
    ├── index.html
    ├── favicon.ico
    └── static/js/, static/css/, etc...
The three files app.py, app.yaml, and requirements.txt are critical for Databricks Apps deployment
medium.com
medium.com
. We will define the exact contents of each below to remove any ambiguity.
1. Flask Application (app.py)
The Flask app will serve the React static files. We configure Flask’s static folder to point to the React build and set up a catch-all route so that any undefined route returns the React app’s index.html (enabling client-side routing via React Router). No dynamic API logic is required for static content, but you can add Flask API routes above the catch-all if needed. Key points for app.py:
Initialize Flask with static folder: We point static_folder to the React build directory ('static'). This allows Flask to serve files from that folder by default
cloudaeon.com
.
Catch-all routing: We define a route that matches both the root ("/") and any subpath (/<path:path>). If the requested path corresponds to an actual file in the static directory, that file is returned; otherwise, we return index.html
cloudaeon.com
. This ensures that routes intended for the React app are handled by the frontend (important for single-page applications using client-side routing).
Bind to all interfaces: In development or debug mode (running app.py directly), run the Flask dev server on host 0.0.0.0 so it’s accessible externally. We’ll rely on Gunicorn in production, but this is a good practice for any Flask app on Databricks
learn.microsoft.com
.
Below is an example implementation of app.py:
from flask import Flask, send_from_directory
import os

app = Flask(__name__, static_folder="static")

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    # If an asset file is requested and exists, serve it from the static folder
    if path and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    # Otherwise, serve the main index.html (React entry point)
    return send_from_directory(app.static_folder, 'index.html')

# For local testing (not used in Databricks Apps deployment, since Gunicorn will launch the app)
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("DATABRICKS_APP_PORT", "8000")))
(The Flask app above is configured to serve the React build: it uses the static folder for assets and returns index.html for any undefined route, allowing the React router to handle front-end paths
cloudaeon.com
cloudaeon.com
. The app binds to 0.0.0.0 and uses the port from the DATABRICKS_APP_PORT environment variable for compatibility with Databricks Apps
learn.microsoft.com
.) Explanation:
app = Flask(__name__, static_folder="static") – This tells Flask to use the static directory for static files. Flask will automatically serve files in this folder at the /static/* URL path, and we can also use send_from_directory to serve specific files
cloudaeon.com
.
The @app.route('/', defaults={'path': ''}) and @app.route('/<path:path>') decorators set up a single view function serve() to handle all routes. Flask will pass any sub-path to this function.
If path is not empty and a file with that name exists in the static folder, we serve it directly (send_from_directory). For example, requests for /static/js/main.js or /favicon.ico will return the actual file from the static build output
cloudaeon.com
.
If the file does not exist (e.g. a route like /dashboard or /profile which are client-side routes in the React app), we fall back to serving index.html
cloudaeon.com
. This allows the React app (which is loaded via index.html) to take over routing.
We use app.run(host="0.0.0.0", port=...) in the __main__ block for local testing convenience. In Databricks Apps, however, we won’t invoke app.run manually – instead, we’ll use Gunicorn to run the app (as configured in app.yaml). Gunicorn will import this app object and serve it. The host is set to 0.0.0.0 to listen on all interfaces (per Databricks requirement) and the port is taken from DATABRICKS_APP_PORT env variable (with a default) to align with the platform’s expected port
learn.microsoft.com
docs.databricks.com
.
2. Databricks App Configuration (app.yaml)
The app.yaml file instructs Databricks how to launch our application. By default, Databricks will try to run python app.py if no command is given
docs.databricks.com
docs.databricks.com
, but for a production-ready deployment we will override this with Gunicorn (a robust WSGI server). In app.yaml, we specify a custom launch command using Gunicorn:
command:
  - gunicorn
  - app:app
  - -w
  - "4"
  - -b
  - 0.0.0.0:8000
# (No env section needed for this app; using default environment variables)
Explanation:
command: This is a list of the command and arguments to run. We use Gunicorn to serve the Flask app:
gunicorn – The Gunicorn server executable (already available in the Databricks runtime).
app:app – This tells Gunicorn to import app (our Python file, minus the .py) and use the app object inside it as the WSGI application
docs.databricks.com
. In our case, app.py defines app = Flask(...), so app:app points Gunicorn to our Flask application instance.
-w "4" – This flag runs Gunicorn with 4 worker processes. Using multiple workers increases throughput and is recommended for production deployments
docs.databricks.com
. (You may adjust the number based on load; 4 is a reasonable default for the 2 vCPU limit on Databricks Apps
docs.databricks.com
docs.databricks.com
.)
-b 0.0.0.0:8000 – Binds the server to host 0.0.0.0 (all network interfaces) on port 8000. Databricks Apps require the app to listen on 0.0.0.0 and on the port specified by the environment variable DATABRICKS_APP_PORT
learn.microsoft.com
. In practice, DATABRICKS_APP_PORT is typically set to 8000 by the platform, and Gunicorn’s default port is 8000 as well. We explicitly bind to ensure compliance. (Note: We could also dynamically insert the env var here, but since it defaults to 8000, this static binding suffices for Databricks Apps.)
By using Gunicorn in app.yaml, we leverage a production-grade WSGI server, as recommended by Databricks for Flask apps
docs.databricks.com
. Gunicorn will manage the Flask app’s lifecycle and handle concurrent requests more robustly than the Flask built-in server. We do not need an env: section in app.yaml for this scenario, since we aren’t using any additional environment variables or secrets in our app. Databricks will automatically provide default env vars like DATABRICKS_APP_PORT, DATABRICKS_HOST, etc., to the runtime
docs.databricks.com
docs.databricks.com
.
3. Python Dependencies (requirements.txt)
The requirements.txt file lists the Python packages that need to be installed in the app environment. Databricks will pip install these during deployment
docs.databricks.com
. It’s crucial to pin versions for reproducibility
learn.microsoft.com
. For our app, the key dependencies are Flask (the web framework) and Gunicorn (the web server). Include them in requirements.txt as follows:
Flask==3.0.3
Gunicorn==23.0.0
Explanation:
We specify Flask and Gunicorn versions explicitly. Databricks Apps already come with certain versions of these pre-installed (Flask 3.0.3 and Gunicorn 23.0.0 as of mid-2025)
docs.databricks.com
docs.databricks.com
, but listing them with exact versions in requirements.txt ensures that our app uses the expected versions and makes the environment consistent with our development/testing. (If the same versions are pre-installed, the install step will be quick or no-op, but pinning avoids future surprises if Databricks updates the defaults
learn.microsoft.com
.)
If your React app or Flask backend requires any other Python libraries (for example, for backend logic, database access, etc.), add them here as well (with pinned versions). For a purely static front-end deployment, Flask and Gunicorn are typically all that’s needed.
Note: The Databricks Apps runtime includes many common libraries (see docs for pre-installed packages
docs.databricks.com
docs.databricks.com
). Apart from Flask/Gunicorn, you likely don’t need to add anything else for serving a static site. (Avoid adding unnecessary packages to keep startup lean
learn.microsoft.com
.)
4. Preparing the React Build
(This step is usually already done, but for completeness:) Ensure you have run your React project’s build process so that the latest static files are in the static/ directory. For example, if using a typical React setup (like Create React App or Vite), run npm run build. This produces an optimized build (often a folder named build/ or dist/). You should then place or rename that build output folder to static (so that index.html and asset files are inside the static directory)
cloudaeon.com
. Double-check that static/index.html references the asset files correctly (usually it will reference scripts/styles by a path like /static/js/... which matches our Flask setup where static assets are served under the /static URL). Avoid duplicate Node build in Databricks: If your project directory still contains a package.json (from your React source), be aware that Databricks will detect it and attempt a Node build by default (running npm install and npm run build)
docs.databricks.com
. Since you already have a built static folder, you can skip including the React source/package.json in the deployment to save time and avoid confusion. In summary, deploy only the static build and the three files above to Databricks. (If you do include a package.json for some reason, ensure the build script is configured or remove it to prevent Databricks from overwriting your static folder on deployment
docs.databricks.com
.)
5. Deploying the App on Databricks
With app.py, app.yaml, and requirements.txt ready (and the static folder in place), you are set to deploy. Databricks Apps can be deployed via the UI or the Databricks CLI: A. Using the Databricks UI:
In your Databricks workspace, go to the Compute section and find the Apps tab
docs.databricks.com
.
Click New → App, choose Custom app, and give it a name (e.g., “react-frontend-app”). Follow any prompts (it will create an app placeholder).
Upload your app files to the workspace: You can do this by clicking on the app and using the UI to import files, or by using the CLI sync as described below.
Once the files (app.py, app.yaml, requirements.txt, and the static folder with all contents) are in a workspace directory, go to the App’s page and click Deploy. Select the folder containing your files as the source.
Confirm and deploy. Databricks will install dependencies and launch the app. This first deployment may take a couple of minutes as the environment is prepared.
B. Using Databricks CLI (recommended for precision):
Ensure Databricks CLI is configured on your local machine (logged in to your workspace).
Create the app in Databricks (via UI as above or CLI). If using CLI, you can run:
databricks apps create --custom --name my-react-app 
(Alternatively, create via UI and note the app name to use in step 4).
Sync/upload code: In a terminal, navigate to your project directory (containing app.py, etc.). Run the Databricks CLI sync command to upload the files to the workspace:
databricks sync . /Workspace/Users/<your-user>/my-react-app-files 
Replace the target path with a suitable workspace path (perhaps under your user workspace or a shared apps folder). This command will upload all files in the current directory to the workspace and keep watching for changes
docs.databricks.com
. (Ensure your .gitignore is configured to ignore any files you don’t want to upload.)
Deploy via CLI: Once files are uploaded, deploy the app with:
databricks apps deploy my-react-app \
    --source-code-path /Workspace/Users/<your-user>/my-react-app-files 
Here, my-react-app is the name of the app you provided, and --source-code-path points to the folder in the workspace containing your synced files
docs.databricks.com
.
Wait for the deployment to complete. You can monitor the progress in the Apps section of the UI. The app is built in an isolated environment (installing requirements and launching Gunicorn as per app.yaml). If there are issues, check the Logs tab of the app for errors (e.g., misnamed files, import errors, etc.).
First-time deployment behavior: After a successful deploy, Databricks will output a URL for your running app
databricks.com
databricks.com
. You can find this in the UI: on the app’s detail page, there will be an App URL (likely an HTTPS address on a databricks domain). This URL is the entry point to your React front-end – clicking it will load the React application served by your Flask/Gunicorn backend.
6. Post-Deployment Verification
Access the App: Click the App URL or navigate to it in your browser. You should see your React application’s UI load (the content of index.html and subsequently your bundled JS/CSS). Verify that it looks correct and that static assets (CSS, JS, images) are loading without 404 errors. Because we configured the catch-all route, navigating directly to any client-side route (e.g. https://.../some-page) should also load the React app (served via index.html), not a 404.
Logs: In the Databricks workspace, open the app’s page and check the Logs tab for any runtime logs. You should see Gunicorn start-up messages and possibly Flask logs indicating requests. If something went wrong (blank page, etc.), the logs can reveal errors (for example, missing file references or Python exceptions).
Permissions: By default, the app is accessible to anyone with the URL if your workspace is on the public internet. You can manage app permissions in Databricks (who can view or use the app) under the app’s settings
docs.databricks.com
docs.databricks.com
, if needed. For internal apps, ensure appropriate ACLs.
Performance: Our setup uses 4 Gunicorn workers by default. Databricks Apps provide up to 2 vCPUs – with 4 workers, each is lightweight, and this should handle moderate traffic. If your app is very lightweight (just serving static files), even 2 workers might be sufficient. You can adjust the -w count in app.yaml if needed. Keep an eye on app memory (max 6 GB)
docs.databricks.com
docs.databricks.com
 if serving very large files or heavy Python processes.
Updates: To update the app (e.g., a new React build or changes to Flask code), repeat the sync and deploy steps: update the files locally, run databricks sync (or manually upload changes), then run databricks apps deploy again (or use the UI’s Deploy button). The app will redeploy and you’ll get the updated version live, typically in under a minute or two.
7. Summary and Best Practices
By following this guide, you have a Flask-backed React application running as a Databricks App. Key takeaways and best practices:
Flask static serving: We leverage Flask to serve a pre-built React app. The configuration uses a catch-all route so that client-side navigation works seamlessly
cloudaeon.com
.
Production server: Instead of Flask’s development server, we configured Gunicorn via app.yaml for a robust, production-ready deployment
docs.databricks.com
. Gunicorn handles multiple requests and is the recommended way to run Flask in Databricks Apps.
Correct host/port: The app is bound to 0.0.0.0 and port 8000, satisfying Databricks’ requirements for routing traffic to the container
learn.microsoft.com
. (Databricks proxies requests to your app through this port.)
Pinned dependencies: We listed exact versions for dependencies in requirements.txt, ensuring consistency with the Databricks runtime and avoiding surprises from unpinned packages
learn.microsoft.com
.
No React source needed: We deployed only the static build output to Databricks. This avoids running unnecessary Node build steps in the deployment and keeps the app lightweight. The Databricks Apps deployment logic will skip Node-related steps if no package.json is present
docs.databricks.com
.
Security & performance: The app inherits Databricks security (running as a non-privileged service principal within your workspace). It’s accessible via HTTPS through Databricks, and you didn’t need to set up any separate infrastructure. The reverse proxy and other management (TLS termination, HTTP/2 support, etc.) are handled by Databricks
learn.microsoft.com
. Always handle any additional back-end logic securely (validate inputs, etc.
learn.microsoft.com
learn.microsoft.com
) and remember that the app will shut down if idle or if it exceeds resource limits (gracefully handle shutdown signals in your code if needed
learn.microsoft.com
).
By focusing on the above configuration, you ensure the React front-end is delivered correctly through the Databricks Apps platform on the first attempt. You now have a front-end running on the same powerful platform as your data workloads, which can be extremely useful for building integrated data applications. Enjoy your deployed app! 🚀 