# Scout AI: API Documentation

## API Endpoint Reference

This document provides a comprehensive catalog of the API endpoints that power the Scout AI localization tool, explaining their functionality, parameters, and response formats.

## Core Endpoints

These endpoints are essential for the primary functionality of the Scout application.

### 1. Localization API

#### `POST /api/chat`

The primary endpoint for localizing content that processes user text through the OpenAI Assistant API and returns both localized content and validation data.

**Request Parameters:**
- `message` (string, required): The source text to be localized
- `target_language` (string, required): The target language code (e.g., "es-us")
- `locale` (string, optional): The specific locale variant, defaults to "en-us"
- `streaming` (boolean, optional): Whether to use server-sent events for streaming responses, defaults to `true`

**Response Format:**
- When streaming (`streaming: true`):
  - Server-sent events with the following data types:
    - Status updates: `{status: "in_progress"|"completed"|"failed"}`
    - Content: `{content: "localized text"}`
    - Validation data: `{validation: {localizationChecklist: [...], styleValidation: [...], finalRationale: "..."}}`
    - Error messages: `{error: "error message"}`
    - Completion flag: `{done: true}`

- When not streaming:
  - JSON object containing:
    - `content` (string): The localized text
    - `validation` (object): Validation data structure
    - `error` (string, if applicable): Error message

**Example Request:**
```json
{
  "message": "Summer brings increased demand for home projects.",
  "target_language": "es-es", 
  "locale": "es-es",
  "streaming": true
}
```

**Internal Processing:**
1. Validates input parameters and length constraints
2. Constructs a system message with localization instructions
3. Creates an OpenAI thread and adds the user message
4. Initiates a run with the configured assistant
5. For streaming responses, polls the assistant API for updates until completion
6. Parses the assistant's response into structured content and validation data
7. Returns the formatted response to the client

### 2. Language Selection API

#### `GET /api/languages`

Returns the list of supported target languages for localization with regional flags and locale codes.

**Request Parameters:** None

**Response Format:**
- Array of language objects containing:
  - `code` (string): Language code (e.g., "es-us")
  - `name` (string): Display name (e.g., "ES-US")
  - `flag` (string): Flag emoji (e.g., "🇺🇸")
  - `locale` (string): Locale identifier (e.g., "es-us")

**Example Response:**
```json
[
  {"code": "es-us", "name": "ES-US", "flag": "🇺🇸", "locale": "es-us"},
  {"code": "en-au", "name": "EN-AU", "flag": "🇦🇺", "locale": "en-au"},
  {"code": "fr-fr", "name": "FR-FR", "flag": "🇫🇷", "locale": "fr-fr"},
  ...
]
```

**Note:** German (de-de), Italian (it-it), and Dutch (nl-nl) are filtered out in the frontend and not available for selection.

## Alternative Chat APIs

The application provides alternative chat endpoints with different implementation approaches.

### 3. Fallback Chat API

#### `POST /api/chat-fallback`

A fallback implementation of the localization feature that uses direct chat completions API instead of the Assistant API.

**Request Parameters:** Same as `/api/chat`

**Response Format:** Same as `/api/chat`

**When Used:** This endpoint serves as a backup in case the primary Assistant API-based implementation fails.

### 4. Synchronous Chat API

#### `POST /api/chat-sync`

A non-streaming version of the chat API that waits for the complete response before returning.

**Request Parameters:**
- Same as `/api/chat`, but ignores the `streaming` parameter

**Response Format:**
- JSON object with the complete response

**When Used:** When a non-streaming response is preferred for simpler client-side implementation.

## Diagnostic & Debug Endpoints

These endpoints are used for testing, debugging, and monitoring the application.

### 5. Assistant Verification API

#### `GET /api/verify-assistant`

Verifies if the OpenAI Assistant exists and is properly configured.

**Request Parameters:** None

**Response Format:**
- Success response:
  ```json
  {
    "status": "success",
    "assistant": {
      "id": "asst_123...",
      "name": "Localization Assistant",
      "model": "gpt-4o-mini",
      "created_at": 1625097600,
      "instructions_length": 1024,
      "tools_count": 2,
      "has_retrieval": true,
      "has_code_interpreter": false,
      "has_function_calling": true
    }
  }
  ```
- Error response:
  ```json
  {
    "status": "error",
    "message": "Error message"
  }
  ```

### 6. OpenAI Test API

#### `GET /api/test-openai`

Tests the OpenAI configuration and connection, verifying API key validity and assistant accessibility.

**Request Parameters:** None

**Response Format:**
- JSON object with test results including:
  - API key validation
  - Assistant details
  - Available models
  - Connection status

### 7. Direct Test API

#### `GET|POST /api/direct-test`

Tests the localization process using the OpenAI API directly with custom HTTP requests.

**Request Parameters (POST):**
- `text` (string): The text to localize
- `target_language` (string): Target language
- `locale` (string): Target locale

**Response Format:**
- Detailed diagnostic information about the API call process

### 8. Debug APIs

Several endpoints for debugging specific components:

- **`GET /debug`**: Shows system configuration and secrets availability
- **`GET /api/test-config`**: Returns application configuration
- **`GET /api/debug-secret`**: Tests secret retrieval (protected)
- **`POST /api/debug-prompt`**: Tests prompt construction
- **`POST /api/debug-parsing`**: Tests response parsing
- **`POST /api/test-simple`**: Simplified test endpoint

## Basic Application Endpoints

### 9. Core Application Endpoints

#### `GET /`

Serves the main application HTML page.

#### `GET /ping`

Basic health check endpoint that returns "pong" to verify the server is responding.

#### `GET /health`

Extended health check with service status information.

**Response Format:**
```json
{
  "app": "healthy",
  "openai": "available|unavailable"
}
```

## Error Handling

All API endpoints utilize a common error handling decorator that:

1. Catches exceptions during processing
2. Logs detailed error information
3. Returns standardized JSON error responses with appropriate HTTP status codes

**Standard Error Response Format:**
```json
{
  "error": "Error message"
}
```

## Security Considerations

The API implements several security measures:

1. **API Key Protection**: OpenAI API keys are stored securely and never exposed to clients
2. **Input Validation**: All user inputs are validated before processing
3. **Size Limits**: Message length is limited to 10,000 characters
4. **Timeouts**: Request processing has a 120-second timeout to prevent resource exhaustion
5. **Error Suppression**: Detailed error information is logged but not exposed to clients in production

## Frontend Integration

The frontend interacts with these APIs primarily through two key endpoints:

1. **`/api/languages`**: Called during application initialization to populate the language dropdown
2. **`/api/chat`**: Called when the user submits content for localization, with results streamed back to the UI

The frontend handles:
- Displaying loading indicators during processing
- Rendering streamed responses as they arrive
- Parsing and formatting validation data for the Quality Validation Report
- Managing error states and user feedback 