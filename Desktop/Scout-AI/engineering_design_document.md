# Engineering Design Document
## Rebuild of Scout AI Web Application with React, Tailwind CSS, Flask, and Databricks Apps

---

### 1. Project Overview & Scope

**Objective:**
Rearchitect the existing Scout AI v1 application (HTML/CSS/Vanilla JS) into a modern, maintainable single-page application using React and Tailwind CSS on the frontend, served by a Flask backend. The app will run on Databricks Apps, leveraging its secret scopes for secure key management and process orchestration.

**Key Goals:**
- **Feature Parity:** Preserve all core functionalities (text input, streaming localization, quality validation, overlays).
- **Modularity:** Clear separation of UI components, styling, and business logic.
- **Performance:** Leverage React’s virtual DOM and Tailwind’s utility-first CSS for fast rendering.
- **Scalability:** Stateless Flask API, deployable via Databricks Apps with CI/CD readiness.
- **Security:** No client-side secrets, robust input validation, secure CORS policies.

---

### 2. System Architecture Overview

```
┌─────────────────────┐        HTTPS        ┌─────────────────────┐
│   React + Tailwind  │ ─────────────────→ │      Flask API      │
│   (SPA served via   │                   │  – Serves static    │
│    Databricks Apps) │ ←───────────────── │    React build      │
├─────────────────────┤   JSON / SSE       ├─────────────────────┤
│ • Components        │                   │ • /api/chat (SSE)   │
│ • Tailwind styles   │                   │ • /api/languages    │
│ • Client routing    │                   │ • /verify-assistant │
└─────────────────────┘                   │ • /health, /ping     │
                                          │ • Static file handler│
                                          └──────┬──────────────┘
                                                 │
                                                 ▼
                                        ┌─────────────────────┐
                                        │ OpenAI Assistant API│
                                        └─────────────────────┘
```

- **Frontend Layer:** React SPA consuming REST & Server-Sent Events.
- **Backend Layer:** Flask app hosting API endpoints, serving static assets, and proxying requests to the OpenAI Assistant API.
- **Deployment:** Databricks Apps with a clean deployment directory to avoid unintended Node.js builds.

---

### 3. React Frontend: Structure & Tailwind Integration

#### 3.1 Project Layout
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── LanguageSelector.jsx
│   │   ├── TextInputContainer.jsx
│   │   ├── ResultContainer.jsx
│   │   ├── QualityDropdown.jsx
│   │   ├── CopyButton.jsx
│   │   └── Overlays/ (Info, QuickStart, ValidationReport)
│   ├── hooks/
│   │   └── useStreamingChat.js
│   ├── utils/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.jsx
│   └── tailwind.css
├── tailwind.config.js
└── package.json
```

#### 3.2 Tailwind Setup
- **Install & Configure:**
  ```bash
  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p
  ```
- **tailwind.config.js:** Import custom CSS variables from `globals.css`.
- **Include in `src/tailwind.css`:**
  ```css
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
  /* import any additional custom utilities here */
  ```

#### 3.3 Component Breakdown
- **`Header`:** App title, navigation links, styles extracted from glass-morphism design.
- **`LanguageSelector`:** Populates options via `/api/languages` call; displays flag emojis.
- **`TextInputContainer` & `ResultContainer`:** Mirror v1 layout but as React components, manage state via hooks.
- **`useStreamingChat`:** Custom hook that fetches `/api/chat` with SSE, pushes updates to `ResultContainer`.
- **`QualityDropdown` & `CopyButton`:** Encapsulate state transitions (disabled → active → success) and animations.

#### 3.4 UI & Style Guidelines

**Global Theme & Layout**

```js
// tailwind.config.js: extend theme
theme: {
  extend: {
    colors: {
      'bg-gradient-start': '#0F1E3F',
      'bg-gradient-end':   '#1B274B',
    }
  }
}
```
```html
<div class="min-h-screen bg-gradient-to-br from-bg-gradient-start to-bg-gradient-end text-white">
  <!-- App content -->
</div>
```

```jsx
<div class="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 py-12">
  {/* Left panel, Right panel */}
</div>
```

**Panels & Glass-Morphism**
```html
<div class="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 space-y-4">
  <!-- Panel header + body -->
</div>
```
- `bg-white/5`, `backdrop-blur-md`, `border-white/10`, `rounded-2xl`

Header bar:
```html
<div class="flex items-center space-x-2">
  <Icon class="w-5 h-5 text-blue-400" />
  <h2 class="text-lg font-semibold">Source Text</h2>
</div>
```

**Form Elements**
- **Select:**
```html
<select class="w-full bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent py-2 px-3 appearance-none cursor-pointer">
  <!-- options -->
</select>
```
- **Textarea:**
```html
<textarea rows="10" class="w-full bg-transparent border border-white/20 rounded-lg placeholder-white/50 p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Enter text to localize…" />
```

**Buttons**
- **Primary:**
```html
<button class="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium px-6 py-3 rounded-full shadow-lg transition duration-200">
  Localize Content
</button>
```
- **Secondary:**
```html
<button class="bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 rounded-lg transition">Copy</button>
```

**Modals & Overlays**
- **Backdrop:** `<div class="fixed inset-0 bg-black/50 backdrop-blur-sm" />`
- **Dialog:**
```html
<div class="fixed inset-0 flex items-center justify-center p-4">
  <div class="bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl max-w-md w-full p-6 space-y-4 text-gray-100">
    <!-- Title + content -->
  </div>
</div>
```

**Animations & Feedback**
- Spinners with `animate-spin`  
- Ping via `<span class="ml-2 inline-block rounded-full bg-green-500 w-2 h-2 animate-ping" />`  
- Focus rings: `focus:ring-2 focus:ring-offset-1`

**Responsive**
- `grid-cols-1 lg:grid-cols-2`
- `w-full lg:w-auto`
- Mobile padding: `px-4 py-6 sm:px-6`

---

### 4. Flask Backend: API Design & Deployment
```python
from flask import Flask, send_from_directory, request, Response, jsonify
import os
from openai_assistant import OpenAIAssistantClient

app = Flask(__name__, static_folder="../frontend/build")

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    file_path = os.path.join(app.static_folder, path)
    if path and os.path.exists(file_path):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/languages', methods=['GET'])
def languages():
    return jsonify([...])

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    client = OpenAIAssistantClient(get_openai_api_key())
    return Response(client.stream_chat(data), mimetype='text/event-stream')

@app.route('/ping')
def ping(): return 'pong'
@app.route('/health')
def health(): return jsonify({"app":"healthy","openai":"available"})
```

---

### 5. OpenAI API Integration Workflow
1. **Create Thread:** `POST /v1/threads`
2. **Add User Message:** `POST /v1/threads/{thread_id}/messages`
3. **Run Assistant:** `POST /v1/threads/{thread_id}/runs`
4. **Stream:** SSE events to client

---

### 6. Deployment: Databricks Apps
- **deploy-stage.sh:** Build React, clean copy, `databricks apps deploy`.
- **app.yaml:** Defines runtime, command.
- **requirements.txt:** Flask, openai, databricks-sdk, httpx.

---

### 7. Security, Authentication, and Error Handling
- API keys in secret scopes only
- CORS restricted to SPA origin
- Input validation & sanitized errors

---

### 8. Scalability & Maintainability
- Stateless APIs behind load balancer
- Modular code separation
- Unit/integration tests
- CI/CD via GitHub Actions

---

### 9. Key Code Snippets & References
- Tailwind variables, Flask static serve pattern, Assistants API steps

---

### 10. Appendix: Glossary & Further Reading
- SSE, Thread/Run, Glass Morphism
- React, Tailwind, Flask, OpenAI, Databricks links

