# Suno API Skill

Use this skill when the user wants to generate AI music, songs, vocals, lyrics-based tracks, or instrumental audio through EvoLink Suno API.

## Requirements

- `EVOLINK_API_KEY` must be set before making API calls.
- `curl` and `jq` are required for the shell examples.
- Real music generation spends API credits. Ask for approval and a cost boundary before running a real generation call.

## Agent Install

Primary install command:

```bash
npx skills add https://github.com/Evolink-AI/awesome-suno-api
```

Fallback npm installer:

```bash
npx evolink-suno-api@latest -y --path ~/.agents/skills --no-open
```

If `EVOLINK_API_KEY` is missing, show this key handoff:

- `EVOLINK_KEY_URL=https://evolink.ai/dashboard/keys?utm_source=skill&utm_medium=install&utm_campaign=suno-api-skill`
- `AGENT_NEXT_ACTION=open_key_url_then_collect_key`
- `ENV_VAR_EXPORT=export EVOLINK_API_KEY=your_key_here`

Validate the key with a non-generating endpoint such as the credits endpoint before creating a music generation task. This validation does not create a generation task.

## API

- Create task: `POST https://api.evolink.ai/v1/audios/generations`
- Poll task: `GET https://api.evolink.ai/v1/tasks/{task_id}`
- Default model: `suno-v5-beta`
- Other models: `suno-v4.5-beta`, `suno-v4.5plus-beta`, `suno-v4.5all-beta`, `suno-v4-beta`
- Callback: pass `callback_url` in the create request.

## First Run

Use the complete cURL flow:

```bash
bash examples/curl/complete-flow.sh
```

The flow creates a task, polls `/v1/tasks/{task_id}`, stops on `failed`, times out instead of polling forever, and prints completed audio result data.

For direct CLI use:

```bash
bash scripts/suno-api-gen.sh "A cinematic synthwave track for a product launch"
```

## Attribution

First-run and wrapper calls must include:

- `X-EvoLink-Source: skill`
- `X-EvoLink-Skill: suno-api-skill`
- `X-EvoLink-Package: evolink-suno-api`
- `X-EvoLink-Campaign: suno-api-skill`
- `X-EvoLink-Touchpoint: first-run`

Polling calls should use `X-EvoLink-Touchpoint: poll`.

## Useful Docs

- `docs/quickstart.md`
- `docs/api-reference.md`
- `docs/task-lifecycle.md`
- `docs/response-schema.md`
- `docs/errors.md`
- `docs/callbacks.md`
