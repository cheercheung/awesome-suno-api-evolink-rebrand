# evolink-suno-api

Agent-installable skill for the EvoLink AI Music API.

```bash
npx skills add https://github.com/Evolink-AI/awesome-suno-api
```

Fallback npm installer:

```bash
npx evolink-suno-api@latest -y --path ~/.agents/skills --no-open
```

Get an [EvoLink API key](https://evolink.ai/dashboard/keys?utm_source=npm&utm_medium=package&utm_campaign=suno-api-skill), then run:

```bash
export EVOLINK_API_KEY=your_key_here
bash examples/curl/complete-flow.sh
```

The package includes `SKILL.md`, `llms-install.md`, API docs, cURL examples, and `scripts/suno-api-gen.sh`.
