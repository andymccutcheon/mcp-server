Configure Databricks app execution with app.yaml
The app.yaml file in a Databricks app defines how your app is executed. If your app requires a different entry point or environment-specific configuration, you can include this optional file in your project to override the default behavior.

You can use the .yaml or .yml file extension. This file must be located in the root of your project directory.

Supported settings
The app.yaml file supports the following settings.

Setting

Type

Description

command

sequence

Use this setting when you require a custom command to run your app. By default, Databricks runs Python apps using the command python <my-app.py>, where <my-app.py> is the first .py file in your app's file structure. If your app includes Node.js, the default command is npm run start. See Deployment logic.

Because Databricks doesn't run the command in a shell, it doesn't pass environment variables defined outside the app configuration to your app. If your app requires additional parameters to run, use the env structure.

This setting is optional.

env

list

Databricks automatically sets several default environment variables in the app runtime environment. This top-level key defines an optional list of additional environment variables to pass to your app. Each variable can use a hardcoded value or reference an external source, such as a secret or database entry.

The valid items in the list are:

name: The name of the environment variable.
One of:
value: The value for the environment variable.
valueFrom: The name of an external source that contains the value, such as a secret or a database table. See Use environment variables to access resources.
This setting is optional.

Example app.yaml for a Streamlit app
The following app.yaml file shows how to configure a Streamlit app. It uses a custom command to start the app with streamlit run, and it sets environment variables for the SQL warehouse ID and a usage tracking flag.

YAML
command: ['streamlit', 'run', 'app.py']
env:
  - name: 'DATABRICKS_WAREHOUSE_ID'
	value: 'quoz2bvjy8bl7skl'
  - name: 'STREAMLIT_GATHER_USAGE_STATS'
	value: 'false'

Use a setup like this if your app depends on a specific compute resource, such as a SQL warehouse, or requires certain environment variables to control runtime behavior.

Example app.yaml for a Flask app
This example shows how to configure a Flask app using the Gunicorn server. The command setting specifies the Gunicorn startup parameters, and the env section sets the path to a Unity Catalog volume as an environment variable.

YAML
command:
  - gunicorn
  - app:app
  - -w
  - 4
env:
  - name: 'VOLUME_URI'
	value: '/Volumes/catalog-name/schema-name/dir-name'

Use this approach when your app needs a production-ready WSGI server like Gunicorn and when it depends on data stored in a Unity Catalog volume or another environment-specific path.

Define environment variables in a Databricks app
Databricks automatically sets certain environment variables in the app runtime environment. These variables provide essential information about the app and workspace, and are accessible to all Databricks apps by default. For a list of default variables, see Databricks Apps system environment.

If your app requires additional environment variables, define them in the app.yaml configuration file in the env section. Each variable requires a name and a value. Variables can use a hardcoded value or reference an external source.

For example:

YAML
env:
  - name: LOG_LEVEL
	value: 'debug'

Hardcoding values like this is safe when the value is static, non-sensitive, and consistent across environments. Other safe examples include value: "true" for feature toggles, value: "us-west" for fixed regions, or value: "UTC" for default timezones.

important
To keep your app secure and portable, never reference secret keys or other sensitive values directly in your app configuration. For example, avoid embedding secret values in the value field of an environment variable or directly in your source code. Instead, use the valueFrom field to securely reference secrets and other managed resources defined in your resources block. This ensures secrets are retrieved from Databricks at runtime and are never exposed in plaintext in your configuration files.

Use environment variables to access resources
If you define app resources, such as SQL warehouses or secrets, reference these resources in the env section of your app.yaml file using the valueFrom field. This connects environment variables in your app to the resource keys defined in resources.

Example app.yaml snippet:

YAML
env:
  - name: WAREHOUSE_ID
	valueFrom: sql_warehouse

  - name: SECRET_KEY
	valueFrom: secret

Then, in your app code, access them as environment variables:

Python
JavaScript
Python
import os

warehouse_id = os.getenv("WAREHOUSE_ID")
secret_value = os.getenv("SECRET_KEY")

To learn more about managing Databricks secrets, see Manage secrets.

Last updated on Jun 23, 2025
Use environment variables to access resources

Tutorial: Develop a Node.js Databricks app
This tutorial shows you how to create a simple Node.js app in Databricks Apps that serves a web page with a dynamic chart using Chart.js and Express. The app includes:

A styled homepage that renders a chart
An API endpoint that returns mock time-series sales data
A dynamic port using an environment variable
Prerequisites
Before you complete this tutorial:

Make sure that your Databricks workspace and local development environment are configured correctly. See Set up your Databricks Apps workspace and development environment.
Create a custom Databricks app to serve as the container for your Node.js code. See Create a custom Databricks app.
Step 1: Install dependencies
Open a terminal and run the following commands to:

Install Node.js
Create a local directory for the source and configuration files for your app
Install Express
brew install node
mkdir my-node-app
cd my-node-app
npm install express

Step 2: Define your app logic
Create a file called app.js with the following contents:

JavaScript
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = process.env.PORT || 8000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use('/static', express.static(path.join(__dirname, 'static')));

// Serve chart page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'static/index.html'));
});

// Serve mock time-series data
app.get('/data', (req, res) => {
  const now = Date.now();
  const data = Array.from({ length: 12 }, (_, i) => ({
	date: new Date(now - i * 86400000).toISOString().slice(0, 10),
	sales: Math.floor(Math.random() * 1000) + 100,
  })).reverse();
  res.json(data);
});

app.listen(port, () => {
  console.log(`🚀 App running at http://localhost:${port}`);
});

This code creates an Express server that:

Serves an HTML page from the /static directory
Responds to /data with mock sales data
Listens on the port defined by the PORT environment variable (or 8000 by default)
Step 3: Add a static HTML file
Create a file at static/index.html that loads Chart.js and renders a line chart. The chart automatically fetches mock data from the /data API and renders it in the browser.

Html
<!DOCTYPE html>
<html>
  <head>
	<title>Sales Dashboard</title>
	<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
	<style>
	  body {
		font-family: sans-serif;
		padding: 2rem;
	  }
	  canvas {
		max-width: 100%;
		height: 400px;
	  }
	</style>
  </head>
  <body>
	<h1>📈 Sales Dashboard</h1>
	<canvas id="salesChart"></canvas>

	<script>
	  async function renderChart() {
		const response = await fetch('/data');
		const data = await response.json();

		const ctx = document.getElementById('salesChart').getContext('2d');
		new Chart(ctx, {
		  type: 'line',
		  data: {
			labels: data.map((d) => d.date),
			datasets: [
			  {
				label: 'Daily Sales',
				data: data.map((d) => d.sales),
				borderWidth: 2,
				fill: false,
			  },
			],
		  },
		  options: {
			responsive: true,
			scales: {
			  y: {
				beginAtZero: true,
			  },
			},
		  },
		});
	  }

	  renderChart();
	</script>
  </body>
</html>

Step 4: Define dependencies
Create a package.json file that declares Express as a dependency and sets up your start script:

JSON
{
  "name": "databricks-chart-app",
  "version": "1.0.0",
  "type": "module",
  "main": "app.js",
  "scripts": {
	"start": "node app.js"
  },
  "dependencies": {
	"express": "^4.19.2"
  }
}

Step 5: Run the app locally
To test the app locally, run the following commands:

npm install
npm run start

Navigate to http://localhost:8000 to see a dynamic chart of mock sales data over the past 12 days.

Node app output

Next steps
Deploy the app. See Deploy a Databricks app.
Replace mock data with data from Unity Catalog or an external API.
Add UI filters, such as a date range or product category.
Secure your app using Databricks secrets or OAuth.

Access HTTP headers passed to Databricks apps
Databricks Apps passes specific X-Forwarded-* HTTP headers from the reverse proxy to your app. Use these headers to access information about the original request, such as the client IP address or protocol.

Databricks Apps includes the following X-Forwarded-* headers in requests that are forwarded from the reverse proxy to your app:

Header

Description

X-Forwarded-Host

The original host or domain requested by the client.

X-Forwarded-Preferred-Username

The user name provided by IdP.

X-Forwarded-User

The user identifier provided by IdP.

X-Forwarded-Email

The user email provided by IdP.

X-Real-Ip

The IP address of the client that made the original request.

X-Request-Id

The UUID of the request.

Access headers in code
You can access forwarded headers in your app code using the request object provided by your web framework. The example below shows how to retrieve the X-Forwarded-User header using popular Python frameworks:

Flask

Python
from flask import Flask, request

app = Flask(__name__)

@app.route("/")
def index():
	user = request.headers.get("x-forwarded-user")
	return f"Hello, {user}!"

FastAPI

Python
from fastapi import FastAPI, Request

app = FastAPI()

@app.get("/")
async def index(request: Request):
	user = request.headers.get("x-forwarded-user")
	return {"message": f"Hello, {user}!"}

These headers are only available when the app runs inside Databricks Apps. When testing locally, you must simulate or manually include them.