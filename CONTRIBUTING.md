# Contributing

Contributions are welcome for docs fixes, examples, integration notes, and agent skill improvements.

Before opening a pull request:

- Keep examples runnable without hidden services.
- Do not commit API keys or generated media.
- Preserve EvoLink attribution headers in first-run examples.
- Run `node --check bin/cli.js`, `bash -n scripts/*.sh examples/curl/complete-flow.sh`, and `./scripts/publish-npm.sh --dry-run`.
