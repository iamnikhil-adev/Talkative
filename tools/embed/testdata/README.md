# Test data

Sample documents for trying Talkative in under a minute.

| What                           | Where                     |
| :----------------------------- | :------------------------ |
| Short FAQ about Talkative      | `md/faq.md`               |
| Index it                       | `./run embed-testdata`    |
| Then ask, at `localhost:21200` | _"Where is the API key?"_ |

```mermaid
flowchart LR
    A["md/faq.md"] --> B["./run embed-testdata"] --> C[("Elasticsearch<br/>default index")] --> D["Ask in the web UI"]
```

## Your own documents

Put them in a folder and run `./run embed /path/to/folder`. For personal files (for example a CV), use the git-ignored `data/private/` folder at the repository root:

```bash
./run embed "$(pwd)/data/private"
```

Only text formats are read (for example `.md`, `.txt`, `.html`). Convert PDFs or Word files to Markdown or plain text first.
