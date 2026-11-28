# Talkative FAQ and Troubleshooting

This page collects common questions and fixes for running Talkative, the self-hosted RAG stack maintained by Nikhil (iamnikhil-adev). If something here does not solve your problem, open an issue at https://github.com/iamnikhil-adev/talkative/issues.

## General questions

### What is Talkative?

Talkative is a local retrieval-augmented generation system. You index your own documents into Elasticsearch, and a local language model served by Ollama answers questions using those documents. It has a web chat UI, an Ollama-compatible API and several command-line tools.

### Does any data leave my computer?

No. Documents, embeddings, questions and answers stay on your machine. The only outbound traffic is downloading Docker images and models the first time.

### Where is the API key?

It is in `services/api/.env` as `API_KEY`, and the same value is in `services/web/.env` and `tools/cli/.env`. Send it as an `X-API-Key` header or `Authorization: Bearer <key>` when calling the API on port 21434. Never commit `.env` files; they are ignored by git.

### How do I add my own documents?

Run `./run embed /path/to/your/folder`. Supported files are read, split into chunks and stored in the `default` index. You can then ask questions about them in the web UI.

## Start-up problems

### "Cannot connect to the Docker daemon" or a named-pipe error

Docker Desktop is not running. Start it, wait until it reports that the engine is running, then try `./run up` again.

### The API container keeps restarting

Look at its logs with `docker logs talkative-api-1`. Common causes are a missing `services/api/.env` (run `./run env`) or Elasticsearch not being healthy yet.

### The web page shows "degraded"

The web UI is running but cannot reach the API. Check `curl http://localhost:21434/health`. Make sure `API_URL=http://api:8000` and that the API key in `services/web/.env` matches the API's key.

## Chat problems

### The first answer takes a very long time

On the first chat request the API downloads the chat model (about 4.7 GB for `deepseek-r1`) and loads it into memory. Watch progress with `docker logs -f talkative-ollama-nvidia-1`. Later answers are much faster.

### I get "401 Unauthorized"

The request did not include a valid API key. Add the `X-API-Key` header with the value from `services/api/.env`.

### Answers ignore my documents

1. Check the index has documents: `curl http://127.0.0.1:21220/default/_count`.
2. Make sure the embedding model is the same in `tools/embed/.env` and `services/api/.env`.
3. Ask more specific questions that use words from your documents.
4. Try a lower temperature such as 0.2 for factual answers.

### Answers are slow on my laptop

Use a smaller chat model, for example `MODEL_NAME=llama3.2` or `MODEL_NAME=qwen2.5:3b`, then run `./run up`. Make sure the model fits in GPU memory; if it does not, Ollama falls back to the much slower CPU.

### The stop button does not stop generation immediately

The browser closes the request, and the web service then closes its connection to the API. A short delay before the model stops is normal.

## Indexing problems

### The embed tool exits with code 1

Embedding failed completely, for example because Ollama or Elasticsearch was unreachable. The log shows an ERROR line with the reason. Make sure the stack is running with `./run up` first.

### The embed tool exits with code 2

Some documents were skipped because they had no usable content. The others were stored. Check the warnings in the log.

### I changed the embedding model and now nothing works

Vectors from different models cannot be mixed. Delete the index with `curl -X DELETE http://127.0.0.1:21220/default` and embed your documents again.

## Maintenance

### How do I stop everything?

Run `./run down`. Your models and index are kept in Docker volumes.

### How do I start completely fresh?

Run `./run clean-full`, which removes containers, volumes and generated `.env` files, then run `./run env` and `./run up` again. This deletes all indexed documents and downloaded models.

### Where are conversation logs stored?

In `docker/volumes/conversation_logs`, one JSON file per exchange. Disable logging with `ENABLE_CONVERSATION_LOGS=false` in `services/api/.env`.
