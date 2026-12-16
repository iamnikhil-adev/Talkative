<p align="center">
  <img src="docs/public/assets/banner.png" alt="Talkative: your documents, your GPU, your answers" width="100%" />
</p>

<p align="center">
  <img src="docs/public/assets/logo.png" alt="" width="72" />
</p>

<h3 align="center">Chat with your own documents. Locally. On your own GPU.</h3>

<p align="center">
  A self-hosted retrieval-augmented generation (RAG) workspace: index a folder, then ask it questions<br/>
  from a browser, a terminal, or any Ollama-compatible client.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-3DFF8B?style=for-the-badge&labelColor=000000" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/RAG-Haystack-1B6FA3?style=for-the-badge&labelColor=000000" alt="Haystack" />
  <img src="https://img.shields.io/badge/LLM-Ollama-3DFF8B?style=for-the-badge&labelColor=000000" alt="Ollama" />
  <img src="https://img.shields.io/badge/vectors-Elasticsearch-1B6FA3?style=for-the-badge&labelColor=000000" alt="Elasticsearch" />
  <img src="https://img.shields.io/badge/runs%20on-Docker-8F9A94?style=for-the-badge&labelColor=000000" alt="Docker" />
</p>

<p align="center">
  <a href="#-quick-start"><b>Quick start</b></a> ·
  <a href="#-screenshots"><b>Screenshots</b></a> ·
  <a href="#-how-it-works"><b>How it works</b></a> ·
  <a href="#-api"><b>API</b></a> ·
  <a href="docs/get-started.md"><b>Docs</b></a>
</p>

---

## ✦ Why Talkative

|                            |                                                                                                       |
| :------------------------- | :---------------------------------------------------------------------------------------------------- |
| 🔒 **Private by default**  | With the default Ollama setup, indexing, vector search and inference all run on hardware you control. |
| 📚 **Your knowledge base** | Point it at a folder; answers are grounded in the passages it retrieves from your files.              |
| ⚡ **GPU accelerated**     | NVIDIA and AMD (ROCm) profiles, or point it at Ollama running on the host.                            |
| 🧩 **Drop-in API**         | Ollama-compatible `/api/chat`, so existing Ollama clients get RAG answers for free.                   |
| 🎨 **A UI worth opening**  | Robot neon interface: dark and light themes, streaming, Markdown, code highlighting, mobile layout.   |

## ✦ By the numbers

<table>
  <tr>
    <td align="center"><h2>61</h2><sub>file types indexed out of the box</sub></td>
    <td align="center"><h2>15</h2><sub>API endpoints, Ollama-compatible</sub></td>
    <td align="center"><h2>5</h2><sub>chunking strategies</sub></td>
    <td align="center"><h2>3</h2><sub>ways to chat: web, CLI, API</sub></td>
  </tr>
  <tr>
    <td align="center"><h2>2</h2><sub>model providers: Ollama, Hugging Face</sub></td>
    <td align="center"><h2>5</h2><sub>tools: embed, scrape, transcribe, CLI, config</sub></td>
    <td align="center"><h2>8</h2><sub>slash commands in the chat</sub></td>
    <td align="center"><h2>1</h2><sub>command to start it: <code>./run up</code></sub></td>
  </tr>
</table>

## ✦ Screenshots

<p align="center">
  <img src="docs/public/assets/screenshots/hero-dark.png" alt="Talkative start screen in the dark theme, with the TALKATIVE wordmark over a neon voice wave" width="100%" />
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/public/assets/screenshots/chat-dark.png" alt="A streamed answer with inline code and a highlighted curl example, dark theme" /></td>
    <td width="50%"><img src="docs/public/assets/screenshots/chat-light.png" alt="The same answer in the light theme" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Dark theme</b> · Markdown and syntax highlighting</sub></td>
    <td align="center"><sub><b>Light theme</b> · same layout in daylight</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/public/assets/screenshots/thinking-dark.png" alt="The composer glowing while Talkative generates an answer" /></td>
    <td width="50%"><img src="docs/public/assets/screenshots/hero-light.png" alt="Start screen in the light theme" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Thinking</b> · the composer glows while a reply streams</sub></td>
    <td align="center"><sub><b>Start screen</b> · light theme with prompt chips</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/public/assets/screenshots/mobile-hero.png" alt="Start screen on a phone" width="240" />
  &nbsp;&nbsp;
  <img src="docs/public/assets/screenshots/mobile-chat.png" alt="A chat answer on a phone" width="240" />
</p>
<p align="center"><sub><b>Mobile</b> · responsive down to small phones</sub></p>

> The sample conversation answers a question from the FAQ in `tools/embed/testdata/`, which `./run embed-testdata` indexes for you.

## ✦ How it works

### The big picture

```mermaid
flowchart LR
    subgraph clients["You"]
        W["🌐 Web chat<br/>:21200"]
        C["⌨️ Terminal CLI"]
        O["🔌 Any Ollama client"]
    end

    subgraph stack["Talkative stack (Docker Compose)"]
        WEB["Web app<br/>Flask"]
        API["Talkative API<br/>Flask + Haystack<br/>:21434"]
        ES[("Elasticsearch<br/>vector store")]
        EV["Elasticvue<br/>:21230"]
    end

    subgraph models["Models"]
        OL["Ollama<br/>local GPU"]
        HF["Hugging Face<br/>optional, hosted"]
    end

    W --> WEB --> API
    C --> API
    O --> API
    API <--> ES
    EV -.-> ES
    API --> OL
    API -.-> HF

    classDef neon fill:#000,stroke:#3DFF8B,color:#E8EFEA
    classDef ocean fill:#0A3D62,stroke:#1B6FA3,color:#E8EFEA
    classDef forest fill:#0F3A28,stroke:#3DFF8B,color:#E8EFEA
    class W,C,O neon
    class WEB,API,EV ocean
    class ES,OL,HF forest
```

### Indexing your documents

```mermaid
flowchart LR
    A["📁 Your folder"] --> B["Read files<br/>61 types, .ragignore"]
    B --> C["Clean text"]
    C --> D["Split into chunks<br/>word · sentence · passage · page · line"]
    D --> E["Embed<br/>nomic-embed-text"]
    E --> F[("Elasticsearch<br/>index")]

    classDef step fill:#0F3A28,stroke:#3DFF8B,color:#E8EFEA
    classDef store fill:#0A3D62,stroke:#1B6FA3,color:#E8EFEA
    class A,B,C,D,E step
    class F store
```

### Answering a question

```mermaid
sequenceDiagram
    autonumber
    actor U as You
    participant W as Web / CLI
    participant A as Talkative API
    participant E as Elasticsearch
    participant L as LLM (Ollama)

    U->>W: Ask a question
    W->>A: POST /api/chat (API key)
    A->>L: Embed the question
    A->>E: Find the top-k closest chunks
    E-->>A: Relevant passages
    A->>L: Prompt = system + passages + history + question
    L-->>A: Tokens, streamed
    A-->>W: Streamed answer
    W-->>U: Rendered Markdown
```

Retrieval grounds the answer in your files, but the model can still be wrong. Check important answers against the source documents.

## ✦ Quick start

**You need:** Docker (Desktop or Engine with Compose), Git with [Git LFS](https://git-lfs.com/), a Bash shell (Git Bash or WSL on Windows), Python 3, and about **15 GB** of free disk for images and models. A GPU is optional but recommended.

```bash
# 1. Clone
git clone https://github.com/iamnikhil-adev/Talkative.git
cd Talkative

# 2. Generate .env files, API key and container profile
./run env

# 3. Build and start everything
./run up

# 4. Index the sample FAQ
./run embed-testdata
```

Then open **http://localhost:21200** and ask _"Where is the API key stored?"_

```mermaid
flowchart LR
    A["./run env"] --> B["./run up"] --> C["./run embed-testdata"] --> D["Open :21200<br/>and ask"]
    classDef s fill:#000,stroke:#3DFF8B,color:#E8EFEA
    class A,B,C,D s
```

The first answer downloads the chat model (`deepseek-r1`, about **4.7 GB**), so give it a minute. After that it is fast.

### Index your own documents

```bash
./run embed /absolute/path/to/your/documents

# or keep personal files in the git-ignored data/private/ folder
./run embed "$(pwd)/data/private"
```

> **Tip:** start with a small folder to check file types and chunk settings before indexing a large collection.

## ✦ Features

| Area                    | What you get                                                                                                  |
| :---------------------- | :------------------------------------------------------------------------------------------------------------ |
| **Retrieval**           | Semantic search over Elasticsearch, configurable top-k, multiple indexes, conversation-aware prompts          |
| **Models**              | Ollama by default, Hugging Face Inference API optional, auto-pull of missing models when allowed              |
| **Generation controls** | Context length, temperature, seed, top-k, top-p, min-p, repetition penalty, prediction length, Mirostat       |
| **Web chat**            | Streaming, stop button, Markdown, Prism code highlighting, dark/light themes, wide mode, mobile layout        |
| **Voice**               | Experimental in-browser text-to-speech with Sherpa-ONNX WebAssembly (about 90 MB model, downloaded on demand) |
| **Ingestion**           | Folder embedding with `.ragignore`, website scraping to Markdown, Whisper audio transcription                 |
| **Security**            | API key via `X-API-Key` or Bearer token, rate limits, permission flags, DOMPurify-sanitised rendering         |
| **Deployment**          | Docker Compose with NVIDIA and AMD GPU profiles, persistent volumes for models, vectors and conversation logs |

## ✦ Chunking options

| Option              |          Default | What it does                                                |
| :------------------ | ---------------: | :---------------------------------------------------------- |
| `--split-by`        |           `word` | Split unit: `word`, `sentence`, `passage`, `page` or `line` |
| `--split-length`    |            `200` | Units per chunk                                             |
| `--split-overlap`   |             `20` | Units shared by neighbouring chunks                         |
| `--split-threshold` |              `5` | Smallest chunk to keep                                      |
| `--es-index`        |        `default` | Elasticsearch index to write to                             |
| `--embedding-model` | from environment | Embedding model to use                                      |
| `--stats`           |              off | Print pipeline statistics                                   |

```bash
./run embed ./knowledge-base --split-by word --split-length 200 --split-overlap 20 --es-index research
```

Use the same embedding model for indexing and for the API. If you change it, re-embed into a fresh index.

<details>
<summary><b>All 61 default file types</b></summary>

| Group           | Extensions                                                    |
| :-------------- | :------------------------------------------------------------ |
| Text and data   | `.txt` `.md` `.rst` `.log` `.csv` `.json` `.yaml` `.yml`      |
| Web             | `.html` `.htm` `.css` `.js` `.jsx` `.ts` `.tsx` `.php`        |
| Python          | `.py` `.pyx` `.pyi` `.ipynb`                                  |
| C and C++       | `.c` `.cpp` `.cc` `.cxx` `.h` `.hpp` `.hxx`                   |
| Java and Kotlin | `.java` `.kt` `.gradle`                                       |
| .NET            | `.cs` `.csproj` `.cshtml`                                     |
| Other           | Ruby, shell, PowerShell, XML, INI, TOML, QML, Rust, Go, Swift |

Override the list with `--extensions`. See every option with `./tools/embed/run.sh --help`.

</details>

## ✦ Chat commands

| Command               | What it does                      |
| :-------------------- | :-------------------------------- |
| `/help`               | Show all commands                 |
| `/model <name>`       | Switch the chat model             |
| `/index <name>`       | Switch the knowledge-base index   |
| `/stream true\|false` | Turn streaming on or off          |
| `/clear`              | Start a new conversation          |
| `/theme dark\|light`  | Change the theme                  |
| `/wide`               | Toggle the wide layout            |
| `/tts on\|off`        | Read answers aloud (experimental) |

## ✦ Services and ports

| Service       | Address                                          | Exposed on     |
| :------------ | :----------------------------------------------- | :------------- |
| Web UI        | [http://localhost:21200](http://localhost:21200) | host           |
| Talkative API | [http://localhost:21434](http://localhost:21434) | host (API key) |
| Elasticsearch | http://127.0.0.1:21220                           | localhost only |
| Elasticvue    | [http://127.0.0.1:21230](http://127.0.0.1:21230) | localhost only |
| Ollama        | http://127.0.0.1:21240                           | localhost only |

## ✦ API

The API key is generated by `./run env` and stored in `services/api/.env`.

```bash
export API_KEY="your-generated-api-key"

curl http://localhost:21434/api/chat \
  -H "Content-Type: application/json" \
  -H "X-API-Key: $API_KEY" \
  -d '{"stream": false, "messages": [{"role": "user", "content": "Summarize my documents."}]}'
```

`Authorization: Bearer $API_KEY` works too.

| Endpoint                                                            |  Method  | Purpose                                      |
| :------------------------------------------------------------------ | :------: | :------------------------------------------- |
| `/health`                                                           |   GET    | Health and build info                        |
| `/api/chat`                                                         |   POST   | RAG chat, streaming or not                   |
| `/api/generate`                                                     |   POST   | Ollama generation proxy                      |
| `/api/embed`, `/api/embeddings`                                     |   POST   | Ollama embedding proxy (new and legacy)      |
| `/api/tags`, `/api/ps`, `/api/show`, `/api/version`                 | GET/POST | Model list, running models, details, version |
| `/api/pull`, `/api/push`, `/api/create`, `/api/copy`, `/api/delete` | various  | Model management                             |
| `/api/blobs/<digest>`                                               | various  | Blob checks                                  |

## ✦ Configuration

| File                | Main settings                                                                                 |
| :------------------ | :-------------------------------------------------------------------------------------------- |
| `services/api/.env` | Provider, chat and embedding models, Ollama URL, Elasticsearch, API key, rate limits, logging |
| `services/web/.env` | API URL and key, host and port, session secret                                                |
| `tools/embed/.env`  | Embedding provider and model, Ollama URL, Elasticsearch index                                 |
| `tools/cli/.env`    | API host and port, API key, timeout, TLS verification                                         |

<details>
<summary><b>Common API settings</b></summary>

| Variable                                    | Purpose                                                   |
| :------------------------------------------ | :-------------------------------------------------------- |
| `PROVIDER`                                  | `ollama` (default) or `hf`                                |
| `MODEL_NAME`                                | Chat model, `deepseek-r1` in the example config           |
| `EMBEDDING_MODEL_NAME`                      | Embedding model, `nomic-embed-text` in the example config |
| `HF_MODEL_NAME` / `HF_EMBEDDING_MODEL_NAME` | Models for the Hugging Face provider                      |
| `HF_API_KEY`                                | Hugging Face token                                        |
| `OLLAMA_URL`                                | Ollama server URL                                         |
| `ES_URL` / `ES_INDEX` / `ES_TOP_K`          | Elasticsearch URL, default index, passages per answer     |
| `REQUIRE_API_KEY` / `API_KEY`               | Authentication on/off and the key                         |
| `MINUTE_RATE_LIMIT` / `DAILY_RATE_LIMIT`    | Request limits (examples: 60 per minute, 86,400 per day)  |
| `ALLOW_MODEL_CHANGE`                        | Let clients pick another model                            |
| `ALLOW_INDEX_CHANGE`                        | Let clients pick another index                            |
| `ALLOW_MODEL_PARAMETER_CHANGE`              | Let clients override generation options                   |
| `ALLOW_MODEL_PULL`                          | Let Talkative download missing models                     |
| `ENABLE_CONVERSATION_LOGS`                  | Turn conversation logging on or off                       |

Restart after editing: `./run down && ./run up`.

</details>

## ✦ More tools

| Command                                                      | What it does                                                         |
| :----------------------------------------------------------- | :------------------------------------------------------------------- |
| `./run scrape https://example.com --output-dir data/scraped` | Crawl a site you own and save pages as Markdown                      |
| `./run transcribe /path/to/audio.mp3`                        | Whisper `large-v3` transcription (NVIDIA GPU), `-m` / `-l` to change |
| `./run cli`                                                  | Chat from the terminal                                               |
| `./run config`                                               | Inspect and edit environment settings                                |
| `./run ps` / `./run logs`                                    | Container status / follow logs                                       |
| `./run rebuild`                                              | Rebuild images and recreate containers                               |
| `./run browser` / `./run evue`                               | Open the web UI / Elasticvue                                         |
| `./run dev-api` / `./run dev-web` / `./run dev-docs`         | Development modes                                                    |
| `./run clean-volumes` / `./run clean-full`                   | ⚠️ Delete data volumes / everything (asks first)                     |

Run `./run` on its own for the full list.

## ✦ Privacy and security

- Keep `.env` files, API keys, Hugging Face tokens and private documents out of git (they are ignored by default).
- With Ollama, prompts never leave your model host. Switching to Hugging Face sends prompts and context to Hugging Face.
- Elasticsearch runs without its own security and is bound to localhost. Don't expose it to an untrusted network.
- Set `REQUIRE_SECURE=true` when running behind a TLS-terminating proxy, and review rate limits before exposing the API.
- Scraping and model downloads make outbound requests. Self-hosted does not mean offline.

## ✦ Tech stack

| Layer         | Technologies                                      |
| :------------ | :------------------------------------------------ |
| RAG           | Haystack, Elasticsearch                           |
| Models        | Ollama, Hugging Face Inference API                |
| Backend       | Python, Flask, Gunicorn                           |
| Frontend      | HTML, Tailwind CSS, vanilla JavaScript            |
| Rendering     | Marked, DOMPurify, Prism                          |
| Speech        | Sherpa-ONNX (WebAssembly), OpenAI Whisper, FFmpeg |
| CLI and tools | aiohttp, Rich, Beautiful Soup, Trafilatura        |
| Infra         | Docker, Docker Compose, GitHub Actions            |
| Docs          | VitePress                                         |

## ✦ Project structure

```text
Talkative/
├── docker/                    # Compose files: base, dev, prod
├── docs/                      # VitePress docs, screenshots and branding
├── examples/docker_compose/   # Example Compose setups
├── services/
│   ├── api/src/               # Routes, auth, Ollama proxy, Haystack pipeline
│   └── web/src/               # Flask app, templates, Tailwind CSS, browser JS
├── tools/
│   ├── cli/                   # Terminal chat client
│   ├── config/                # Interactive environment helper
│   ├── embed/                 # Convert, split, embed and index documents
│   ├── scrape/                # Website crawler to Markdown
│   └── transcribe/            # Whisper transcription container
├── setup.py                   # Environment and runtime profile setup
└── run / run.sh               # Command entry point
```

## ✦ Development

```bash
pip install pre-commit && pre-commit run --all-files   # lint and format, same as CI
make -C services/web build-css                         # rebuild the Tailwind CSS
yarn install && yarn docs:dev                          # run the docs site
```

## ✦ License

Talkative is released under the [MIT License](LICENSE). Use it, change it, ship it.

## ✦ Author

Made by **Nikhil Chandwani** · [@iamnikhil-adev](https://github.com/iamnikhil-adev)

Get in touch:

- LinkedIn: [nikhil-chandwani](https://www.linkedin.com/in/nikhil-chandwani/)
- Instagram: [@i.am.nikhil._](https://www.instagram.com/i.am.nikhil._/)
- Email: [chandwani.n.m@gmail.com](mailto:chandwani.n.m@gmail.com)

<p align="center">
  <img src="docs/public/assets/favicon/favicon.svg" alt="" width="40" /><br/>
  <sub>Talk to your own data, on your own machine.</sub>
</p>
