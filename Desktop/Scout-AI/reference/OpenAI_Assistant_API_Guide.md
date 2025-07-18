# Using a Custom Assistant via the OpenAI API

## Assistants, Threads, and Runs

The OpenAI Assistants API introduces a stateful workflow that is more complex than a single chat completion call. Instead of sending a prompt and getting a reply in one request, as with the Chat Completion API, you work with three key objects: **Assistants**, **Threads**, and **Runs**.

Your custom assistant, identified by an `assistant_id` (like `asst_LETvY=DYmpL&SpOsZLIfD`), encapsulates a base model plus any preset instructions or tools.

A **thread** represents a conversation session, storing messages between user and assistant, and a **run** is an execution instance where the assistant processes the thread's messages to generate a response.

In simpler terms:
- The **assistant** is *who* will answer
- The **thread** is *where* the conversation lives  
- The **run** is *how* you invoke the assistant on that conversation

![Figure: Example of an Assistant (left), a conversation Thread (middle), and a Run (right) linking an assistant to that thread for generating a response](image-placeholder)

In this illustration, the green box is the user's message on a thread, the purple box is the assistant's answer added after running the assistant. The run (right side) shows that the assistant, here a "Personal" bot, was executed on the "Retirement planning" thread, and it lists the steps it took (e.g., using a tool, then creating a message) to produce the response.

According to OpenAI's documentation, threads are independent of assistants - unlike a typical ChatGPT session where a conversation is tied to a model. This means you must explicitly associate your assistant with a thread via a run in order to get a completion. Creating a run tells the assistant to look at the messages in this thread and respond, or use tools as needed.

## Step by Step: Getting a Response from Your Assistant

Even in a single user, single question scenario, where the user provides some marketing content and expects one response, you need to follow the Assistants API workflow.

Here are the required steps (assuming you already have a custom assistant created and you have the `assistant_id`):

### 1. Create a New Thread

Start a fresh thread to represent the conversation context. This is done via a POST request to the `/v1/threads` endpoint (no need to tie it to the assistant yet).

For example, using the API you would call `POST /v1/threads` and get back a `thread_id`.

In code, this might be: `client.beta.threads.create()` which returns a thread object with an ID.

### 2. Add the User's Message to the Thread

Once you have a `thread_id`, add the user's input as a message in that thread. You call the `threads/messages` endpoint with the thread ID, including the message content and specifying the role as "user".

For instance: `POST /v1/threads/{thread_id}/messages` with a JSON body containing the user's text.

This step "shares" the user's input with the thread (i.e., stores the message in the conversation history).

### 3. Run the Assistant on the Thread

Now you initiate the assistant to process the thread. This is done by creating a run. You call `POST /v1/threads/{thread_id}/runs` and specify the `assistant_id` in the request body, or as a parameter.

This tells the system to have that particular assistant read the thread's messages (which includes the user message from step 2) and generate a response. Essentially, you're calling the assistant by creating a run associated with your assistant and the current thread.

At this point, the assistant starts working - it may just formulate an answer, or if your assistant has tools enabled, it might perform tool actions, etc., but all of that will be managed within the run.

### 4. Wait for Completion

A run is an asynchronous process. The initial response from the run creation call will contain a `run_id` and a status, often starting as "queued" or "in_progress". You'll usually need to poll the run's status endpoint: `GET /v1/threads/{thread_id}/runs/{run_id}` until it shows "completed".

In practice, the OpenAI SDK provides helper methods to wait for the run to finish. This step ensures the assistant has finished generating its answer (and any tool usage if applicable).

### 5. Retrieve the Assistant's Response

Once the run is completed, the assistant's answer will have been added as a new message in the thread, with role "assistant". You can fetch the messages from the thread (e.g., `GET /v1/threads/{thread_id}/messages`) to get the latest assistant message.

The response message will contain the assistant's content - the answer to the user's input, which you can then return back to the user in your app.

## Summary

Each of these steps corresponds to an API call in the v1 Assistants API (and similar in v2, though v2 has some differences per the migration guide).

To recap: yes, you must create a thread, post the user's message to that thread, and then run the assistant on it to get a response. This is true even for simple interactions. In a simple app where a user submits some text and gets a single answer, you would perform steps 1-5 for each query (step 1 is only needed if you don't already have a thread).

The thread can be new each time if you don't need to retain context between queries, or one thread per user request.

After retrieving the answer, you can display it to the user.

By following this workflow - call the assistant via a run on a thread, and share the message by adding user input to the thread - you leverage the Assistants API as intended. The documentation and community guides emphasize that using the Assistants API involves these multiple steps, rather than a single completion call.

Once implemented, the advantage is that the API will manage conversation history and tool usage for you, which can be especially powerful for complex assistants. But regardless of complexity, to simply feed input to a custom assistant and get its output, you do need to go through the thread → message → run → response cycle as outlined above.

## References

- [Assistants API Overview - Python SDK](https://cookbook.openai.com/examples/assistants_api_overview_python)
- [How to get response from the v1 Assistants API endpoint](https://stackoverflow.com/questions/77708041/openai-assistants-api-how-to-get-response-from-the-v1-assistants-api-endpoint)