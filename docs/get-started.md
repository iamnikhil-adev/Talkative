# Getting Started with Talkative

Talkative is a self-hosted RAG (retrieval-augmented generation) stack. You index local text files into Elasticsearch, and a local model served by Ollama answers questions using them. Everything stays on your computer.

## Features

- **Local and cloud models:** [Ollama](https://ollama.com/) locally, or the [Hugging Face API](https://huggingface.co/).
- **Elasticsearch** vector store for document chunks.
- **Document chunking** with configurable splitting.
- **Web scraping** and **audio transcription** tools.
- **Web UI and CLI.** The web UI works offline.
- **Ollama API proxy**, so any Ollama client gets retrieval.
- **API key or bearer token** authentication.

## Step 1: Prerequisites

::: info
Talkative is a toolkit for developers and tinkerers and assumes basic command-line familiarity. On Windows, use Git Bash or [WSL](https://learn.microsoft.com/en-us/windows/wsl/about).
:::

- [Docker](https://docs.docker.com/get-started/) (Docker Desktop on Windows/macOS).
- [Git](https://docs.github.com/en/get-started/getting-started-with-git) and [Git LFS](https://git-lfs.com).
- Optional: an NVIDIA GPU. On macOS, or Linux with an AMD GPU, install [Ollama](https://ollama.com/) on the host; setup detects this.

## Step 2: Install and start

```bash
git clone https://github.com/iamnikhil-adev/talkative.git
cd talkative
./run env
./run up
```

`./run env` creates the `.env` files, generates a shared API key and a web session secret, and selects the GPU profile. `./run up` builds the images and starts everything. The first build takes a while.

## Step 3: Test your setup

### 3.1 Index the sample FAQ

```bash
./run embed-testdata
```

This indexes the short FAQ in `tools/embed/testdata/md`. It also pulls the embedding model if needed. For your own private files, use `data/private/` (git-ignored) and run `./run embed "$(pwd)/data/private"`.

### 3.2 Open the web interface

```bash
./run browser
```

or open `http://localhost:21200`.

### 3.3 Ask a question

```plain
Where is the API key stored?
```

Talkative answers from the indexed FAQ.

::: info
The first chat downloads the chat model (about 4.7 GB for the default `deepseek-r1`). This happens only once.
:::

## Step 4: Embed your own data

Embeddings live in an **index**. The default index is `default`. If you use another one, select it in the web UI with `/index myindex`.

```bash
./run embed /my/data/path
```

Supported text extensions include `.txt`, `.md`, `.py`, `.html`, `.js`, `.cpp`, `.hpp` and `.xml`; pass `--extensions` to change the list.

Splitting can be tuned with `--split-by` (`word`, `sentence`, `passage`, `page`, `line`), `--split-length`, `--split-overlap` and `--split-threshold`. See the [Haystack DocumentSplitter documentation](https://docs.haystack.deepset.ai/docs/documentsplitter). Use `--es-index <name>` for another index and `--embedding-model <name>` for another model. For all options:

```bash
./tools/embed/run.sh --help
```

## Step 5: Explore

Other tools in the repository:

- `./run scrape`: save web pages as text (only your own sites, or sites you have permission to scrape).
- `./run transcribe`: convert audio to text with Whisper (needs an NVIDIA GPU).
- `./run cli`: chat from the terminal.
- `/help` in the web UI lists the chat commands.

Running `./run` without arguments lists every command.

## Configuration

Configuration lives in `.env` files inside each service or tool folder, for example `services/api/.env`. Edit them by hand or use:

```sh
./run config
```

### Changing the chat model

In `services/api/.env`:

- `MODEL_NAME`: the default chat model.
- `HF_MODEL_NAME`: (optional) the model for the Hugging Face provider.

### Changing the embedding model

- `EMBEDDING_MODEL_NAME`: the default embedding model (keep it the same in `tools/embed/.env`).
- `HF_EMBEDDING_MODEL_NAME`: (optional) for the Hugging Face provider.

After changing the embedding model, delete the index and embed your documents again.

---

Questions or problems? Open an issue at [github.com/iamnikhil-adev/talkative](https://github.com/iamnikhil-adev/talkative/issues).
