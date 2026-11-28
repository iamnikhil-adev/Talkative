# Test data

`./run embed-testdata` indexes the Markdown files in `md/`. It currently holds a short FAQ about using Talkative.

To index your own documents, put them in a folder and run `./run embed /path/to/folder`. For personal files (for example a CV), use the git-ignored `data/private/` folder at the repository root:

```bash
./run embed "$(pwd)/data/private"
```

Only text formats are read (for example `.md`, `.txt`, `.html`). Convert PDFs or Word files to Markdown or plain text first.
