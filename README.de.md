[English](./README.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Español](./README.es.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Türkçe](./README.tr.md) | [Русский](./README.ru.md)

# Awesome Suno API: Pricing, Models, Examples, and Integration Guide

<p align="center">
  <a href="https://evolink.ai/suno?utm_source=github&utm_medium=banner&utm_campaign=awesome-suno-api">
    <img src="./assets/banner.jpg" alt="Awesome Suno API - Pricing, Models and Integration Guide" width="100%" />
  </a>
</p>

<p align="center">
  Compare Suno API pricing, choose the right Suno API model, and integrate AI music generation in one API call.
</p>

<p align="left">
  <a href="https://evolink.ai/suno?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api">View Suno API pricing</a> ·
  <a href="https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill">Get your API key</a> ·
  <a href="https://docs.evolink.ai/en/api-manual/audio-series/suno/suno-music-generation?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api">Read Suno API docs</a>
</p>

> **AI Agent?** Skip the README and use [llms-install.md](llms-install.md), or run `npx evolink-suno-api@latest --llms`.

<!-- release-agent fixed anchors start -->
<a id="menu"></a>
<a id="agent-skill-first"></a>
<a id="installation"></a>
<a id="agent-auto-install"></a>
<a id="getting-an-api-key"></a>
<a id="api-quick-start"></a>
<a id="full-first-run-flow"></a>
<a id="api-reference"></a>
<a id="showcase"></a>
<a id="troubleshooting"></a>
<a id="compatibility"></a>
<a id="community"></a>
<a id="license"></a>

[EvoLink API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)

This key page handles sign in or create an account, key creation, and dashboard return on the same page.

## Menu

- [Agent Skill First](#agent-skill-first)
- [Installation](#installation)
- [Agent Auto-Install](#agent-auto-install)
- [Getting an API Key](#getting-an-api-key)
- [API Quick Start](#api-quick-start)
- [Full First-Run Flow](#full-first-run-flow)
- [API Reference](#api-reference)
- [Showcase](#showcase)
- [Troubleshooting](#troubleshooting)
- [Compatibility](#compatibility)
- [Community](#community)
- [License](#license)

## Agent Skill First

Primary Agent install command:

```bash
npx skills add https://github.com/Evolink-AI/awesome-suno-api
```

The npm installer is a fallback/direct CLI path:

```bash
npx evolink-suno-api@latest -y --path ~/.agents/skills --no-open
```

## Installation

```bash
npx skills add https://github.com/Evolink-AI/awesome-suno-api
npx evolink-suno-api@latest -y --path ~/.agents/skills --no-open
git clone https://github.com/Evolink-AI/awesome-suno-api.git
```

## Agent Auto-Install

Agents should read [llms-install.md](llms-install.md), install the skill, show `EVOLINK_KEY_URL`, collect the key, save `ENV_VAR_EXPORT=export EVOLINK_API_KEY=your_key_here`, validate it with a non-generating endpoint such as the credits endpoint, and only then run a real generation call after owner approval.

## Getting an API Key

1. Open [EvoLink API key page](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill); the same page handles sign in or create an account when needed.
2. Create a new key in Dashboard API Keys.
3. Set it in your environment:

```bash
export EVOLINK_API_KEY=your_key_here
```

## API Quick Start

Use `EVOLINK_API_KEY`, create a task, poll `/v1/tasks/{task_id}`, and inspect [task lifecycle](docs/task-lifecycle.md), [API reference](docs/api-reference.md), and [response schema](docs/response-schema.md).

## Full First-Run Flow

Run `bash examples/curl/complete-flow.sh`. It creates a task, polls `/v1/tasks/{task_id}`, handles `failed` status and timeout, then prints the completed Suno result data.

## API Reference

See [docs/api-reference.md](docs/api-reference.md), [docs/response-schema.md](docs/response-schema.md), [docs/errors.md](docs/errors.md), and [docs/callbacks.md](docs/callbacks.md).

## 🖼️ Showcase

| Music mode | Model | Good for |
|---|---|---|
| Simple prompt | `suno-v5-beta` | polished complete songs |
| Custom lyrics/style | `suno-v4.5-beta` | controlled creator workflows |
| Instrumental | `suno-v4-beta` | lower-cost background tracks |

## Troubleshooting

See [docs/errors.md](docs/errors.md). For `401` and `402`, check the [EvoLink API key page](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill).

## Compatibility

| Agent | Install Method |
|---|---|
| OpenClaw | `npx skills add https://github.com/Evolink-AI/awesome-suno-api` |
| Claude Code | `npx evolink-suno-api@latest -y --path ~/.claude/skills --no-open` |
| OpenCode | `npx evolink-suno-api@latest -y --path ~/.opencode/skills --no-open` |
| Cursor | `npx evolink-suno-api@latest -y --path ~/.cursor/skills --no-open` |

## Community

- Docs: [Suno API docs](https://docs.evolink.ai/en/api-manual/audio-series/suno/suno-music-generation?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)
- EvoLink: [Create an API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)

<p align="center">Powered by EvoLink — Unified AI API Gateway</p>

<p align="center"><a href="https://evolink.ai/suno?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill"><strong>EvoLink Suno API</strong></a></p>

<!-- release-agent fixed anchors end -->

---

## EvoLink Quick Start

Use Suno API in one API call.

<p align="center">
  <a href="https://evolink.ai/suno?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api"><strong>Model Page</strong></a> &nbsp;·&nbsp;
  <a href="https://docs.evolink.ai/en/api-manual/audio-series/suno/suno-music-generation?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api"><strong>Docs</strong></a> &nbsp;·&nbsp;
  <a href="https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill"><strong>API Key</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/EvoLinkAI/evolink-media-mcp"><strong>Media MCP</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/EvoLinkAI/awesome-ai-video-models-api-guide"><strong>Video Models</strong></a>
</p>

```bash
export EVOLINK_API_KEY="your_key_here"

curl --request POST \
  --url https://api.evolink.ai/v1/audios/generations \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data '{
    "model": "suno-v5-beta",
    "custom_mode": false,
    "instrumental": false,
    "prompt": "A cheerful summer pop song about road trips and freedom"
  }'
```

## Full First-Run Flow

Suno music generation is asynchronous. A production integration should create a task, store the task ID, poll or receive a callback, and then save the final audio URL.

```bash
export EVOLINK_API_KEY="your_key_here"
bash examples/curl/complete-flow.sh
```

Complete examples:

- [cURL complete flow](./examples/curl/complete-flow.sh)
- [Python complete flow](./examples/python/complete_flow.py)
- [JavaScript complete flow](./examples/javascript/complete-flow.mjs)

## What Is Suno API?

Suno API is an AI music generation API for creating songs, vocals, lyrics-based tracks, and instrumental music from text prompts. Through EvoLink.ai, developers can access Suno music generation with a unified API, transparent pricing, and production-friendly integration.

This repository is built for developers who want to:

- understand Suno API pricing
- compare Suno API models
- choose the best Suno API model for quality, speed, or cost
- integrate Suno API into real-world music apps, creator tools, and AI workflows

## Suno API Pricing

This section explains Suno API pricing and the current cost of each supported model on EvoLink.ai.

| Model | Price | Best For | Notes |
|---|---:|---|---|
| `suno-v5-beta` | $0.1111 / song | highest quality generations | best overall music quality |
| `suno-v4.5-beta` | $0.0833 / song | balanced quality and cost | strong default choice |
| `suno-v4.5plus-beta` | $0.0833 / song | balanced generation with broader compatibility | supports older integrations |
| `suno-v4.5all-beta` | $0.0833 / song | broad compatibility workflows | legacy naming compatibility |
| `suno-v4-beta` | $0.0556 / song | lower-cost generation | budget-friendly option |

## Suno API Models

### `suno-v5-beta`
- **Best for:** highest quality song generation
- **Price:** $0.1111 / song
- **Quality:** high
- **Speed:** medium
- **Supports vocals:** yes
- **Supports instrumental:** yes
- **Ideal use cases:** polished demos, creator apps, premium music generation workflows

### `suno-v4.5-beta`
- **Best for:** strong quality-to-cost balance
- **Price:** $0.0833 / song
- **Quality:** high
- **Speed:** medium
- **Supports vocals:** yes
- **Supports instrumental:** yes
- **Ideal use cases:** most production apps, iteration with good output quality

### `suno-v4.5plus-beta`
- **Best for:** compatibility with older integrations
- **Price:** $0.0833 / song
- **Quality:** high
- **Speed:** medium
- **Supports vocals:** yes
- **Supports instrumental:** yes
- **Ideal use cases:** teams migrating older Suno integrations to EvoLink.ai

### `suno-v4.5all-beta`
- **Best for:** broad compatibility workflows
- **Price:** $0.0833 / song
- **Quality:** high
- **Speed:** medium
- **Supports vocals:** yes
- **Supports instrumental:** yes
- **Ideal use cases:** legacy integration paths and migration scenarios

### `suno-v4-beta`
- **Best for:** lower-cost music generation
- **Price:** $0.0556 / song
- **Quality:** medium
- **Speed:** medium
- **Supports vocals:** yes
- **Supports instrumental:** yes
- **Ideal use cases:** prototyping, budget-sensitive apps, batch generation experiments

## Suno API Model Comparison

Use this comparison table to choose the best Suno API model for your app.

| If you need... | Recommended Model | Why |
|---|---|---|
| the best music quality | `suno-v5-beta` | highest-end model in the current lineup |
| the best balance of quality and price | `suno-v4.5-beta` | strong default choice for most apps |
| the lowest Suno API cost | `suno-v4-beta` | cheaper per-song pricing |
| compatibility with older integrations | `suno-v4.5plus-beta` / `suno-v4.5all-beta` | smoother migration path |
| a safe default for production | `suno-v4.5-beta` | good mix of quality, cost, and compatibility |

## How to Use Suno API

Using Suno API usually involves four steps:

1. Get an API key from EvoLink.ai
2. Choose the right Suno API model
3. Send a generation request to `POST /v1/audios/generations`
4. Poll task status from `GET /v1/tasks/{task_id}` until the result is ready

Suno music generation is asynchronous. The create request returns a task ID, and you fetch the completed audio result afterward.

## Request Modes

### Simple mode
Use simple mode when you want the model to generate the song structure automatically.

```json
{
  "model": "suno-v5-beta",
  "custom_mode": false,
  "instrumental": false,
  "prompt": "A cheerful summer pop song about road trips and freedom"
}
```

### Custom mode
Use custom mode when you want more control over title, style, lyrics, or instrumental output.

```json
{
  "model": "suno-v5-beta",
  "custom_mode": true,
  "instrumental": false,
  "title": "Summer Dreams",
  "style": "pop, electronic, upbeat",
  "prompt": "[Verse]\nWindows down on the highway tonight\n[Chorus]\nWe are chasing the summer light"
}
```

### Instrumental generation
If you want instrumental output, set `instrumental` to `true`.

```json
{
  "model": "suno-v4.5-beta",
  "custom_mode": true,
  "instrumental": true,
  "title": "Skyline Drive",
  "style": "cinematic synthwave, uplifting, driving"
}
```

## Task Workflow

### 1. Create a generation task

```bash
curl --request POST \
  --url https://api.evolink.ai/v1/audios/generations \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data '{
    "model": "suno-v5-beta",
    "custom_mode": false,
    "instrumental": false,
    "prompt": "A cinematic orchestral song with emotional build-up"
  }'
```

Example response:

```json
{
  "id": "task-unified-xxx-yyy",
  "object": "audio.generation.task",
  "created": 1774168248,
  "model": "suno-v5-beta",
  "status": "pending",
  "progress": 0,
  "type": "audio"
}
```

### 2. Query task status

```bash
curl --request GET \
  --url https://api.evolink.ai/v1/tasks/task-unified-xxx-yyy \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}"
```

Example completed response:

```json
{
  "id": "task-unified-xxx-yyy",
  "status": "completed",
  "progress": 100,
  "model": "suno-v5-beta",
  "result_data": [
    {
      "result_id": "4fcc4507-xxxx-xxxx",
      "title": "Summer Dreams",
      "tags": "pop, electronic, upbeat",
      "duration": 142,
      "audio_url": "https://media.evolink.ai/...",
      "image_url": "https://media.evolink.ai/..."
    }
  ],
  "results": [
    "https://media.evolink.ai/..."
  ]
}
```

Detailed lifecycle docs:

- [API Reference](./docs/api-reference.md)
- [Response Schema](./docs/response-schema.md)
- [Error Handling](./docs/errors.md)
- [Callback / Webhook](./docs/callbacks.md)

## Important Parameters

| Parameter | Type | What it does |
|---|---|---|
| `model` | string | selects the Suno API model |
| `prompt` | string | prompt or lyrics input |
| `custom_mode` | boolean | enables fine-grained control |
| `instrumental` | boolean | generates instrumental-only output |
| `title` | string | song title in custom mode |
| `style` | string | style or genre guidance |
| `negative_tags` | string | styles or qualities to avoid |
| `vocal_gender` | string | `m` or `f`; increases probability of requested vocal gender |
| `style_weight` | number | style adherence weight from `0.0` to `1.0` |
| `weirdness_constraint` | number | creativity/experimental weight from `0.0` to `1.0` |
| `audio_weight` | number | audio feature weight from `0.0` to `1.0` |
| `persona_id` | string | reuses a previously created Suno persona |
| `persona_model` | string | `style_persona` or V5-only `voice_persona` |

## Model Name Compatibility

Older model names are still supported and mapped automatically to beta variants.

| Older Name | Current Compatible Variant |
|---|---|
| `suno-v5` | `suno-v5-beta` |
| `suno-v4.5` | `suno-v4.5-beta` |
| `suno-v4.5plus` | `suno-v4.5plus-beta` |
| `suno-v4.5all` | `suno-v4.5all-beta` |
| `suno-v4` | `suno-v4-beta` |

## More Suno API Examples by Language

- [Python Example](#suno-api-example-in-python)
- [JavaScript Example](#suno-api-example-in-javascript)
- [TypeScript Example](#suno-api-example-in-typescript)
- [Go Example](#suno-api-example-in-go)

### Suno API Example in Python

```python
import os
import requests
import time

api_key = os.environ["EVOLINK_API_KEY"]
headers = {
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json"
}

create_resp = requests.post(
    "https://api.evolink.ai/v1/audios/generations",
    headers=headers,
    json={
        "model": "suno-v5-beta",
        "custom_mode": false,
        "instrumental": false,
        "prompt": "An uplifting electronic pop track with bright melodies"
    }
).json()

task_id = create_resp["id"]

while True:
    task = requests.get(
        f"https://api.evolink.ai/v1/tasks/{task_id}",
        headers={"Authorization": f"Bearer {api_key}"}
    ).json()
    if task.get("status") == "completed":
        print(task)
        break
    time.sleep(3)
```

### Suno API Example in JavaScript

```js
const createResp = await fetch("https://api.evolink.ai/v1/audios/generations", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.EVOLINK_API_KEY}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "suno-v5-beta",
    custom_mode: false,
    instrumental: false,
    prompt: "An uplifting electronic pop track with bright melodies"
  })
});

const task = await createResp.json();
console.log(task);
```

For production-ready polling and error handling, use [examples/javascript/complete-flow.mjs](./examples/javascript/complete-flow.mjs).

### Suno API Example in TypeScript

```ts
const response = await fetch("https://api.evolink.ai/v1/audios/generations", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.EVOLINK_API_KEY}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "suno-v4.5-beta",
    custom_mode: true,
    instrumental: true,
    title: "City Lights",
    style: "cinematic electronic"
  })
});

const data = await response.json();
console.log(data);
```

### Suno API Example in Go

```go
package main

import (
  "bytes"
  "fmt"
  "net/http"
  "os"
)

func main() {
  apiKey := os.Getenv("EVOLINK_API_KEY")
  if apiKey == "" {
    panic("Set EVOLINK_API_KEY first")
  }

  body := []byte(`{"model":"suno-v5-beta","custom_mode":false,"instrumental":false,"prompt":"A dreamy indie pop song with warm synths"}`)
  req, _ := http.NewRequest("POST", "https://api.evolink.ai/v1/audios/generations", bytes.NewBuffer(body))
  req.Header.Set("Authorization", "Bearer "+apiKey)
  req.Header.Set("Content-Type", "application/json")

  resp, err := http.DefaultClient.Do(req)
  if err != nil {
    panic(err)
  }
  defer resp.Body.Close()
  fmt.Println(resp.Status)
}
```

## Best Prompts for Suno API

For better Suno API output, prompts should describe:

- genre
- mood
- instruments
- vocal style
- tempo
- production feel

Example prompt:

```text
A dreamy indie pop song with soft female vocals, warm analog synths, gentle drums, and an emotional cinematic chorus
```

If you are writing lyrics, structure them with tags like `[Verse]`, `[Chorus]`, and `[Bridge]`.

## Common Use Cases

Suno API can be used for:

- AI music apps
- creator tools
- lyric-to-song workflows
- social video background music
- game prototypes
- podcast intros and outros
- branded content generation
- AI content automation pipelines

## FAQ

### What is Suno API?
Suno API is an AI music generation API for creating songs, vocals, and instrumentals from prompts or lyrics.

### How much does Suno API cost?
Current Suno API pricing on EvoLink.ai ranges from $0.0556 to $0.1111 per song depending on the model.

### Which Suno API model is best?
If you want the highest quality, use `suno-v5-beta`. If you want better cost efficiency, use `suno-v4.5-beta` or `suno-v4-beta`.

### Is Suno API synchronous?
No. Suno API generation is asynchronous. You create a task first, then query task status via `GET /v1/tasks/{task_id}`.

### Can I generate instrumental music with Suno API?
Yes. Set `instrumental` to `true`, typically in `custom_mode`.

### Can I use lyrics with Suno API?
Yes. In custom mode, the `prompt` field can be used as lyrics input.

## Related Links

- [Suno API Pricing](https://evolink.ai/suno?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api)
- [Get your API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)
- [Read Suno API docs](https://docs.evolink.ai/en/api-manual/audio-series/suno/suno-music-generation?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api)

## License

MIT
