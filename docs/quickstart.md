# EvoLink AI Music API Quickstart

## Install The Agent Skill

```bash
npx skills add https://github.com/Evolink-AI/awesome-suno-api
```

Fallback npm installer:

```bash
npx evolink-suno-api@latest -y --path ~/.agents/skills --no-open
```

## Get An API Key

Open the [EvoLink API key page](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill). The same page handles sign in or create an account, key creation, and dashboard return.

```bash
export EVOLINK_API_KEY=your_key_here
```

Validate the key with a non-generating endpoint such as the credits endpoint before creating a generation task.

## Create A Music Task

```bash
curl --request POST \
  --url https://api.evolink.ai/v1/audios/generations \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}" \
  --header "Content-Type: application/json" \
  --header "X-EvoLink-Source: skill" \
  --header "X-EvoLink-Skill: suno-api-skill" \
  --header "X-EvoLink-Package: evolink-suno-api" \
  --header "X-EvoLink-Campaign: suno-api-skill" \
  --header "X-EvoLink-Touchpoint: first-run" \
  --data '{
    "model": "suno-v6-beta",
    "custom_mode": false,
    "instrumental": false,
    "prompt": "A cheerful summer pop song about road trips and freedom"
  }'
```

## Poll The Task

Use `GET /v1/tasks/{task_id}` until the status is `completed` or `failed`.

```bash
bash examples/curl/complete-flow.sh
```
