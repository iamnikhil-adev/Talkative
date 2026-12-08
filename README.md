# Talkative

<p align="center">
  <img src="docs/public/assets/banner.png" alt="Talkative — your self-hosted RAG playground" width="100%" />
</p>

<p align="center">
  <strong>Your documents. Your models. Your knowledge base.</strong><br/>
  A self-hosted retrieval-augmented generation (RAG) workspace for chatting with your own data.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-8b5cf6.svg" alt="MIT License"/></a>
  <a href="https://github.com/deepset-ai/haystack"><img src="https://img.shields.io/badge/RAG-Haystack-0ea5e9.svg" alt="Haystack"/></a>
  <a href="https://ollama.com/"><img src="https://img.shields.io/badge/local%20inference-Ollama-22c55e.svg" alt="Ollama"/></a>
  <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/deployment-Docker-2496ed.svg" alt="Docker"/></a>
</p>

<p align="center">
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="docs/get-started.md">Documentation</a>
</p>

---

## ✦ What is Talkative?

**Talkative** turns a folder of documents into a searchable knowledge base that you can query through a chat interface, terminal client, or API.

It combines a document-ingestion pipeline with vector retrieval and language-model generation. Files are converted, cleaned, split into smaller passages, embedded, and stored in Elasticsearch. When you ask a question, Talkative retrieves relevant passages and supplies them—along with the conversation context—to a language model to generate an answer.

The default setup uses **Ollama for local inference**. A **Hugging Face Inference API provider** is also available when you want to use hosted models instead. The stack is orchestrated with Docker Compose and includes a browser-based chat UI, CLI utilities, and an Ollama-compatible API.

> **Privacy, accurately stated:** with the default local Ollama configuration, document indexing, vector storage, retrieval, and model inference run on infrastructure you control. If you switch to Hugging Face, prompts and the context sent for inference are processed by that remote provider. Web scraping also makes outbound requests to the sites you choose.

## ✦ At a glance

| Capability          | What Talkative provides                                            |
| ------------------- | ------------------------------------------------------------------ |
| Knowledge base      | Index your own files into an Elasticsearch vector store            |
| Retrieval           | Haystack pipeline with configurable top-k retrieval                |
| Model providers     | Ollama (local) and Hugging Face Inference API                      |
| Interfaces          | Web chat, terminal CLI, and HTTP API                               |
| Compatibility       | Ollama-style chat and model-management endpoints                   |
| Ingestion utilities | Folder embedding, web scraping, and audio transcription            |
| Deployment          | Docker Compose, with NVIDIA and AMD GPU profiles                   |
| Access control      | API-key / Bearer-token authentication and configurable rate limits |

## ✦ Interface

The repository includes desktop and mobile screenshots. The web interface supports dark and light themes, streaming responses, Markdown rendering, code highlighting, and a responsive chat layout.

<p align="center">
  <img src="docs/public/assets/screenshots/desktop-dark.png" alt="Talkative chat interface in dark theme" width="900"/>
</p>
<p align="center">
  <sub>Desktop · Dark theme</sub>
</p>

<p align="center">
  <img src="docs/public/assets/screenshots/desktop-dark-glow.png" alt="Talkative chat interface while generating a response" width="49%"/>
  <img src="docs/public/assets/screenshots/desktop-light.png" alt="Talkative chat interface in light theme" width="49%"/>
</p>
<p align="center">
  <sub>Generation state · Light theme</sub>
</p>

<p align="center">
  <img src="docs/public/assets/screenshots/mobile-dark.png" alt="Talkative responsive mobile chat interface" width="280"/>
</p>
<p align="center">
  <sub>Responsive mobile layout</sub>
</p>

## ✦ Features

### Retrieval-augmented chat

- **Bring your own knowledge.** Index local folders instead of relying only on a model's pre-trained knowledge.
- **Semantic retrieval.** Text chunks are embedded and stored in Elasticsearch, then relevant passages are retrieved for each question.
- **Conversation-aware prompts.** The query pipeline combines retrieved context, previous messages, and a configurable system prompt.
- **Configurable chunking.** Choose a split unit—word, sentence, passage, page, or line—and tune chunk length, overlap, and minimum split threshold.
- **Multiple indexes.** Keep separate knowledge collections and select an index in the UI or through API options.
- **Streaming and standard responses.** The chat API supports streaming and non-streaming response modes.

### Model flexibility

- **Ollama by default.** Run chat and embedding models locally and let Talkative pull missing models when permitted.
- **Hugging Face provider.** Configure hosted chat and embedding models through the Hugging Face Inference API.
- **Generation controls.** Configure context length, temperature, seed, top-k, top-p, min-p, repetition controls, prediction length, and Mirostat options.
- **Model permissions.** Control whether API clients may switch models or change generation parameters.

### Interfaces and integrations

- **Web chat.** Responsive interface with dark/light themes, Markdown, syntax highlighting, message streaming, and a stop-generation control.
- **Terminal client.** Interactive CLI with streaming support, conversation context, and retry handling.
- **Ollama-compatible API.** Connect compatible clients to Talkative so chat requests can use retrieval-augmented answers.
- **API proxy.** Forward supported Ollama model and generation operations to the configured Ollama server.
- **Chat commands.** Use slash commands to change models, indexes, streaming, theme, layout, and other UI options.
- **Optional browser text-to-speech.** Experimental Sherpa-ONNX WebAssembly TTS can read responses aloud in the browser.

### Document and data tools

- **Embedding utility.** Recursively process supported files, clean text, split documents, generate embeddings, and write them to Elasticsearch.
- **Ignore rules.** Add paths or directory names to a `.ragignore` file to keep them out of the indexing run.
- **Web scraper.** Crawl pages under a chosen base URL and save extracted content as Markdown files.
- **Audio transcription.** Run OpenAI Whisper in a container to turn audio files into text.
- **Configuration helper.** Generate environment files, API credentials, and a container profile with the setup utility.

### Deployment and safeguards

- Docker Compose coordinates the API, web interface, Elasticsearch, Elasticvue, and Ollama profile.
- NVIDIA GPU support is available through the NVIDIA container runtime; AMD GPU support is provided through the Linux ROCm profile.
- API authentication accepts `X-API-Key` or `Authorization: Bearer <token>`.
- Configurable request-rate limits and permission flags help control API usage.
- The web UI sanitizes rendered Markdown with DOMPurify before inserting it into the page.
- Docker volumes persist the Ollama model store and Elasticsearch data; conversation logs can be persisted separately.

## ✦ Architecture

Talkative separates the client interfaces, API orchestration, retrieval store, and model provider. Docker Compose brings the local services together.

<p align="center">
  <img src="docs/public/assets/architecture.svg" alt="Talkative system architecture showing web and CLI clients, Flask API, Haystack, Elasticsearch, and Ollama or Hugging Face model providers" width="100%"/>
</p>

### Main components

| Component       | Responsibility                                                                 |
| --------------- | ------------------------------------------------------------------------------ |
| Web application | Flask-served chat interface and browser-side interaction                       |
| API service     | Authenticates requests, validates chat payloads, and coordinates RAG responses |
| Haystack        | Composes the embedding, retrieval, prompt-building, and generation pipeline    |
| Elasticsearch   | Stores document chunks and their vector embeddings                             |
| Ollama          | Runs local chat and embedding models, and exposes model operations             |
| Hugging Face    | Optional hosted inference provider for chat and embeddings                     |
| Embed tool      | Reads, cleans, splits, embeds, and indexes local documents                     |
| Scrape tool     | Collects website content and writes Markdown output                            |
| Transcribe tool | Runs Whisper transcription in a container                                      |
| CLI             | Provides terminal-based access to Talkative's API                              |

## ✦ How the RAG workflow works

<p align="center">
  <img src="docs/public/assets/rag-workflow.svg" alt="Talkative RAG workflow: collect documents, clean and split, embed and index, then retrieve relevant chunks and generate a response" width="100%"/>
</p>

1. **Collect:** point the embedding utility at a directory containing your documents.
2. **Prepare:** supported files are converted to Haystack documents, cleaned, and filtered using ignore rules.
3. **Split:** the document splitter creates smaller passages using your configured strategy.
4. **Embed:** the selected embedding provider converts each passage into a vector.
5. **Index:** Elasticsearch stores the chunks and embeddings in the configured index.
6. **Ask:** a user submits a question through the web UI, CLI, or API.
7. **Retrieve:** Talkative embeds the question and retrieves the most relevant document chunks.
8. **Generate:** the retrieved context and conversation history are added to the prompt, and the selected language model generates the answer.

The model's answer is generated from the context made available to it; retrieval improves grounding, but does not guarantee that every answer is correct. Verify important information against the original sources.

## ✦ Technology stack

| Layer                 | Technologies                         |
| --------------------- | ------------------------------------ |
| Language              | Python, JavaScript                   |
| RAG orchestration     | Haystack                             |
| Local model runtime   | Ollama                               |
| Hosted model provider | Hugging Face Inference API           |
| Vector database       | Elasticsearch                        |
| API and web server    | Flask, Gunicorn                      |
| Web UI                | HTML, Tailwind CSS, JavaScript       |
| Markdown and code     | Marked, DOMPurify, Prism             |
| Browser speech        | Sherpa-ONNX, WebAssembly             |
| CLI                   | Python, aiohttp, Rich                |
| Web scraping          | aiohttp, Beautiful Soup, Trafilatura |
| Audio transcription   | OpenAI Whisper, FFmpeg               |
| Containers            | Docker, Docker Compose               |
| Documentation         | VitePress                            |

## ✦ Quick start

### Prerequisites

- [Docker Desktop](https://docs.docker.com/get-started/) or Docker Engine with the Compose plugin.
- [Git](https://git-scm.com/) and [Git LFS](https://git-lfs.com/).
- A Bash-compatible shell. On Windows, use Git Bash or WSL.
- Python 3 for the environment setup utility.
- Approximately **15 GB of free disk space** for the initial container images and model downloads. Actual usage depends on the models you choose.
- Optional: a supported NVIDIA GPU/runtime or an AMD GPU on Linux for accelerated local inference.

On macOS, or on Linux systems where you prefer host-managed inference, you can run Ollama on the host and configure Talkative to use that Ollama URL. The setup guide explains the provider and GPU options.

### 1. Clone the repository

```bash
git clone https://github.com/iamnikhil-adev/Talkative.git
cd Talkative
```

### 2. Generate the environment

```bash
./run env
```

The setup utility creates service-specific `.env` files from the checked-in examples, generates shared API credentials and a web session secret where needed, and selects the detected container profile. Keep the generated `.env` files private; they are ignored by Git.

### 3. Build and start the stack

```bash
./run up
```

The first run builds the containers and starts the services. Allow a little time for image downloads and service initialization.

### 4. Index the sample knowledge base

```bash
./run embed-testdata
```

This indexes the sample FAQ included in `tools/embed/testdata/`.

### 5. Open Talkative

Open **http://localhost:21200** in your browser and ask:

> Where is the API key stored?

The first chat may download the default chat model, `deepseek-r1` (approximately 4.7 GB according to the setup guide). The embedding model may also need to be downloaded on first use.

### 6. Index your own documents

```bash
./run embed /absolute/path/to/your/documents
```

The folder is mounted into the embedding container and processed recursively. For a private working folder, create `data/private/` locally (it is Git-ignored) and run:

```bash
./run embed "$(pwd)/data/private"
```

> **Tip:** start with a small folder to verify the file types and chunking settings before indexing a large collection.

## ✦ Supported document formats

The embedding CLI ships with a broad default extension list, including:

- **Text and data:** `.txt`, `.md`, `.rst`, `.log`, `.csv`, `.json`, `.yaml`, `.yml`
- **Web:** `.html`, `.htm`, `.css`, `.js`, `.jsx`, `.ts`, `.tsx`, `.php`
- **Python:** `.py`, `.pyx`, `.pyi`, `.ipynb`
- **C and C++:** `.c`, `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp`, `.hxx`
- **Java and Kotlin:** `.java`, `.kt`, `.gradle`
- **.NET:** `.cs`, `.csproj`, `.cshtml`
- **Other languages and configuration:** Ruby, shell scripts, PowerShell, XML, INI, TOML, QML, Rust, Go, and Swift

You can override the extension list with `--extensions`. Check the current CLI options with:

```bash
./tools/embed/run.sh --help
```

### Chunking options

| Option              |          Default | Description                                                  |
| ------------------- | ---------------: | ------------------------------------------------------------ |
| `--split-by`        |           `word` | Split unit: `word`, `sentence`, `passage`, `page`, or `line` |
| `--split-length`    |            `200` | Number of units in each chunk                                |
| `--split-overlap`   |             `20` | Overlap between consecutive chunks                           |
| `--split-threshold` |              `5` | Minimum split length to keep                                 |
| `--es-index`        |        `default` | Elasticsearch index to write to                              |
| `--embedding-model` | From environment | Embedding model to use                                       |
| `--stats`           |              Off | Print embedding pipeline statistics                          |

Example:

```bash
./run embed ./knowledge-base \
  --split-by word \
  --split-length 200 \
  --split-overlap 20 \
  --es-index research
```

The embedding model used for indexing should match the embedding model configured for retrieval. If you change embedding models, re-embed your documents into a fresh or cleared index so vectors remain compatible.

## ✦ Web interface commands

Type `/help` in the chat to see the command help. The current UI command handler includes:

| Command                           | Purpose                                  |
| --------------------------------- | ---------------------------------------- |
| `/help`                           | Show available commands                  |
| `/model <name>`                   | Select a model                           |
| `/index <name>`                   | Select a knowledge-base index            |
| `/stream true` or `/stream false` | Enable or disable streaming              |
| `/clear`                          | Clear the current chat                   |
| `/theme dark` or `/theme light`   | Set the theme                            |
| `/wide`                           | Toggle wide layout                       |
| `/tts on` or `/tts off`           | Enable or disable browser text-to-speech |

**Text-to-speech is experimental.** Enabling it downloads a browser-side model (about 90 MB) and initializes WebAssembly inference. The current UI does not provide a detailed inference-status indicator.

## ✦ Other tools

### Web scraping

Scrape pages starting from a base URL and save extracted content as Markdown:

```bash
./run scrape https://example.com \
  --output-dir data/scraped \
  --batch-size 5
```

The scraper follows pages on the selected site, uses bounded concurrent requests and retry delays, and excludes common binary file extensions by default. Only scrape websites and content you own or have permission to access. Review the saved output before indexing it.

### Audio transcription

```bash
./run transcribe /path/to/audio.mp3
```

The transcription container uses OpenAI Whisper and FFmpeg. The wrapper defaults to the `large-v3` model and English; model and language can be overridden with `-m` and `-l`. The repository's getting-started guide notes that this workflow requires an NVIDIA GPU.

### Terminal chat

```bash
./run cli
```

The CLI connects to the Talkative API using the shared API key configured during setup.

### Configuration utility

```bash
./run config
```

Use the interactive configuration helper to inspect and adjust discovered environment settings.

## ✦ Services and ports

The development Compose stack exposes the following local services:

| Service       | Address                                          | Purpose                                                 |
| ------------- | ------------------------------------------------ | ------------------------------------------------------- |
| Web UI        | [http://localhost:21200](http://localhost:21200) | Browser chat interface                                  |
| Talkative API | [http://localhost:21434](http://localhost:21434) | Authenticated HTTP API                                  |
| Elasticsearch | [http://127.0.0.1:21220](http://127.0.0.1:21220) | Vector document store                                   |
| Elasticvue    | [http://127.0.0.1:21230](http://127.0.0.1:21230) | Elasticsearch index browser                             |
| Ollama        | [http://127.0.0.1:21240](http://127.0.0.1:21240) | Local model server (when the Ollama profile is enabled) |

Elasticsearch, Elasticvue, and the Ollama port are bound to loopback in the Compose configuration. The API port in the development Compose file is published on the host; protect it with the configured API-key authentication and your host/network firewall.

## ✦ API usage

Talkative exposes an Ollama-compatible chat endpoint with retrieval added to the generation flow. The API also includes an Ollama proxy for supported model-management and generation operations.

### Chat request

The generated API key is stored in `services/api/.env` and shared with the web and CLI services. Export it in your shell before making a request:

```bash
export API_KEY="your-generated-api-key"
```

Send a non-streaming chat request:

```bash
curl http://localhost:21434/api/chat \
  -H "Content-Type: application/json" \
  -H "X-API-Key: $API_KEY" \
  -d '{
    "stream": false,
    "messages": [
      {"role": "user", "content": "Summarize the main points in my indexed documents."}
    ]
  }'
```

You can also authenticate with a Bearer token:

```bash
-H "Authorization: Bearer $API_KEY"
```

### API surface

| Endpoint                                         | Method  | Description                                              |
| ------------------------------------------------ | ------- | -------------------------------------------------------- |
| `/health`                                        | GET     | API health and build information                         |
| `/api/chat`                                      | POST    | RAG chat; supports streaming and non-streaming responses |
| `/api/generate`                                  | POST    | Ollama-compatible generation proxy                       |
| `/api/embeddings`                                | POST    | Legacy Ollama embeddings proxy                           |
| `/api/embed`                                     | POST    | Ollama embedding proxy                                   |
| `/api/show`, `/api/pull`, `/api/tags`, `/api/ps` | Various | Model information, pulls, and status                     |
| `/api/create`, `/api/copy`, `/api/delete`        | Various | Model management operations                              |

The proxy also implements additional Ollama routes for push operations and blob checks. All protected endpoints require the configured API key when `REQUIRE_API_KEY=true`.

## ✦ Configuration

Configuration is split by service. Start from the checked-in examples and let `./run env` create local files:

| File                | Main settings                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `services/api/.env` | Provider, chat/embedding models, Ollama URL, Elasticsearch, API key, rate limits, model permissions, logging |
| `services/web/.env` | API URL/key, host/port, session secret, static-asset settings                                                |
| `tools/embed/.env`  | Embedding provider/model, Ollama URL, Elasticsearch index and credentials                                    |
| `tools/cli/.env`    | API host/port, API key, timeout, TLS verification                                                            |
| `tools/scrape/.env` | Scraper-specific settings where configured                                                                   |

### Common API settings

| Variable                                 | Purpose                                                                       |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| `PROVIDER`                               | `ollama` (default) or `hf`                                                    |
| `MODEL_NAME`                             | Default Ollama chat model; example configuration uses `deepseek-r1`           |
| `EMBEDDING_MODEL_NAME`                   | Default Ollama embedding model; example configuration uses `nomic-embed-text` |
| `HF_MODEL_NAME`                          | Chat model when using the Hugging Face provider                               |
| `HF_EMBEDDING_MODEL_NAME`                | Embedding model when using the Hugging Face provider                          |
| `HF_API_KEY`                             | Hugging Face credential for hosted inference                                  |
| `OLLAMA_URL`                             | Ollama server URL                                                             |
| `ES_URL` / `ES_INDEX`                    | Elasticsearch URL and default index                                           |
| `ES_TOP_K`                               | Number of retrieved passages to use                                           |
| `REQUIRE_API_KEY` / `API_KEY`            | API authentication toggle and secret                                          |
| `MINUTE_RATE_LIMIT` / `DAILY_RATE_LIMIT` | Request limits (example defaults: 60/minute and 86,400/day)                   |
| `ALLOW_MODEL_CHANGE`                     | Permit clients to select a different model                                    |
| `ALLOW_INDEX_CHANGE`                     | Permit clients to select a different index                                    |
| `ALLOW_MODEL_PARAMETER_CHANGE`           | Permit generation-option overrides                                            |
| `ALLOW_MODEL_PULL`                       | Permit automatic Ollama model downloads                                       |
| `ENABLE_CONVERSATION_LOGS`               | Enable or disable conversation logging                                        |

After changing model or provider settings, ensure the embedding utility and API use compatible embedding configurations. Restart the affected services after editing environment files:

```bash
./run down
./run up
```

## ✦ Privacy and security notes

- Keep generated `.env` files, API keys, Hugging Face tokens, and private source documents out of version control.
- The API accepts either `X-API-Key` or `Authorization: Bearer`; use a strong, private key and do not expose it in browser code or public logs.
- Enable HTTPS enforcement with `REQUIRE_SECURE=true` when deploying behind a correctly configured TLS-terminating proxy.
- The example rate limits and permission flags are configurable; review them before exposing the API beyond your machine.
- The default Compose configuration disables Elasticsearch's built-in security and binds its port to localhost. Do not expose that service directly to an untrusted network.
- Conversation logging is configurable. Review the log volume and retention practices before indexing or discussing sensitive material.
- Local Ollama inference keeps prompts on your own model host. Selecting the Hugging Face provider sends inference requests to Hugging Face.
- Scraping and model downloads require outbound network access. “Self-hosted” does not mean the application never makes network requests.

Talkative is a developer-oriented project, not a compliance certification or a guarantee that generated answers are accurate. Apply your own access controls and data-handling policies for sensitive workloads.

## ✦ Common commands

| Command                           | Description                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| `./run env`                       | Generate or update environment files                                                      |
| `./run up` / `./run down`         | Start / stop the Compose stack                                                            |
| `./run ps`                        | Show container status                                                                     |
| `./run logs`                      | Follow service logs                                                                       |
| `./run rebuild`                   | Rebuild images and recreate containers                                                    |
| `./run embed <path>`              | Embed a local folder                                                                      |
| `./run embed-testdata`            | Embed the included sample FAQ                                                             |
| `./run scrape <base-url>`         | Scrape an authorized website                                                              |
| `./run transcribe <audio-path>`   | Transcribe an audio file                                                                  |
| `./run cli`                       | Start terminal chat                                                                       |
| `./run config`                    | Open the environment configuration helper                                                 |
| `./run browser`                   | Open the web UI                                                                           |
| `./run evue`                      | Open Elasticvue                                                                           |
| `./run dev-api` / `./run dev-web` | Start API / web development mode                                                          |
| `./run dev-docs`                  | Run the VitePress docs locally                                                            |
| `./run clean-env`                 | Remove generated environment files                                                        |
| `./run clean-volumes`             | Remove persistent data volumes (destructive)                                              |
| `./run clean-full`                | Remove project containers, images, volumes, and generated environment files (destructive) |

Run `./run` without a command to see the complete command list. Destructive cleanup commands prompt for confirmation but permanently remove the targeted data.

## ✦ Project structure

```text
Talkative/
├── .github/
│   └── workflows/             # Linting, docs deployment, image publishing
├── docker/
│   ├── docker-compose.base.yml
│   ├── docker-compose.dev.yml
│   └── docker-compose.prod.yml
├── docs/
│   ├── .vitepress/            # Documentation site configuration and theme
│   ├── public/assets/         # Branding, screenshots, and diagrams
│   └── get-started.md
├── examples/
│   └── docker_compose/        # Example Compose configurations
├── services/
│   ├── api/
│   │   └── src/
│   │       ├── api/           # Routes, auth, config, Ollama proxy
│   │       └── core/          # Haystack RAG pipeline and model/store managers
│   └── web/
│       └── src/               # Flask web app, templates, CSS, browser JS
├── tools/
│   ├── cli/                   # Terminal chat client
│   ├── config/                # Interactive environment helper
│   ├── embed/                 # Document conversion, splitting, embedding
│   ├── scrape/                # Website crawler and Markdown extraction
│   └── transcribe/            # Whisper transcription container
├── setup.py                   # Environment and runtime profile setup
├── run                        # Command entry point
└── run.sh                     # Main command dispatcher
```

## ✦ Development and documentation

The repository includes pre-commit formatting/lint hooks and a GitHub Actions workflow that runs them on pushes and pull requests.

Run the hooks locally:

```bash
pip install pre-commit
pre-commit run --all-files
```

The VitePress documentation can be run locally:

```bash
yarn install
yarn docs:dev
```

Build the documentation site:

```bash
yarn docs:build
```

The GitHub Pages deployment workflow is manually triggered and requires GitHub Pages to be enabled for the repository. The Docker Hub publishing workflows are also manual and require the repository's Docker Hub credentials to be configured as Actions secrets.

## ✦ Releases and container images

There are currently **no published GitHub Releases** attached to this repository. The source can be cloned directly from the repository.

The project includes manual GitHub Actions workflows for publishing service images to Docker Hub (API, web, CLI, embed, scrape, and a separate transcription image). These workflows require Docker Hub credentials in repository secrets and must be run manually; their presence does not mean images have already been published.

Talkative is a multi-service application rather than a single installable Python library or npm package. The root `package.json` is used for the VitePress documentation toolchain. To run Talkative, clone the repository and use the Docker Compose workflow above.

## ✦ License

Talkative is released under the **MIT License**. See [LICENSE](LICENSE) for the full license text.

## ✦ Author

**Nikhil Chandwani**
GitHub: [@iamnikhil-adev](https://github.com/iamnikhil-adev)

---

<p align="center">
  <sub>Built for people who want to talk to their own data—with control over the stack behind the conversation.</sub>
</p>
