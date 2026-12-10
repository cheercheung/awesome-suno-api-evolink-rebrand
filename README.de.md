[English](./README.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Español](./README.es.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Türkçe](./README.tr.md) | [Русский](./README.ru.md)

# Awesome EvoLink AI Music API: Preise, Modelle, Beispiele und Integrationsleitfaden

<p align="center">
  <a href="https://evolink.ai/ai-music-api?utm_source=github&utm_medium=banner&utm_campaign=awesome-suno-api">
    <img src="./assets/banner.jpg" alt="Record player with musical notes" width="100%" />
  </a>
</p>

Dieses praxisnahe Repository hilft Entwicklern, die Preise der EvoLink AI Music API zu verstehen, Modelle zu vergleichen und AI music generation mit nur einem API-Aufruf zu integrieren.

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

Run `bash examples/curl/complete-flow.sh`. It creates a task, polls `/v1/tasks/{task_id}`, handles `failed` status and timeout, then prints the completed music generation result.

## API Reference

See [docs/api-reference.md](docs/api-reference.md), [docs/response-schema.md](docs/response-schema.md), [docs/errors.md](docs/errors.md), and [docs/callbacks.md](docs/callbacks.md).

## 🖼️ Showcase

| Music mode | V6 request options | Good for |
|---|---|---|
| Simple prompt | `custom_mode: false` | Polished complete songs |
| Custom lyrics and style | `custom_mode: true` | Controlled creator workflows |
| Instrumental | `instrumental: true` | Background tracks |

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

- Docs: [EvoLink AI Music API docs](https://evolink.ai/docs/en/api-manual/audio-series/evolink-ai-music/evolink-ai-music-generation?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)
- EvoLink: [Create an API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)

<p align="center">Powered by EvoLink — Unified AI API Gateway</p>

<p align="center"><a href="https://evolink.ai/ai-music-api?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill"><strong>EvoLink AI Music API</strong></a></p>

<!-- release-agent fixed anchors end -->

---

## Quick Start: EvoLink AI Music API mit einer einzigen API-Anfrage integrieren

Nutze die EvoLink AI Music API mit nur einem API-Aufruf.

```bash
curl --request POST \
  --url https://api.evolink.ai/v1/audios/generations \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data '{
    "model": "suno-v6-beta",
    "prompt": "A cheerful summer pop song about road trips and freedom"
  }'
```

<p align="left">
  <a href="https://evolink.ai/ai-music-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api">EvoLink AI Music API Pricing ansehen</a> ·
  <a href="https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill">API Key holen</a> ·
  <a href="https://evolink.ai/docs/en/api-manual/audio-series/evolink-ai-music/evolink-ai-music-generation?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api">API-Dokumentation lesen</a>
</p>

## Was ist die EvoLink AI Music API?

Die EvoLink AI Music API ist eine KI-Musik-API zum Erstellen von Songs, Vocals, lyrics-basierten Tracks und Instrumentalstücken aus Text-Prompts. Über EvoLink.ai erhalten Entwickler Zugriff auf EvoLink AI Music generation mit einer einheitlichen API, transparenter Pricing und produktionsreifer Integration.

Dieses Repository richtet sich an Entwickler, die:

- die EvoLink AI Music API Pricing verstehen möchten
- EvoLink AI Music API models vergleichen möchten
- das passende model nach Qualität, Geschwindigkeit oder Kosten auswählen wollen
- die EvoLink AI Music API in Musik-Apps, creator tools und AI workflows integrieren möchten

## Modelle und Preise der EvoLink AI Music API

| Modell | Modell-ID | Preis pro Generierung | Geeignet für |
|---|---|---:|---|
| V6 | `suno-v6-beta` | 8 Credits (ca. $0.118) | Standardwahl für natürlichen Gesang und musikalische Details |
| V6 Mini | `suno-v6-mini-beta` | 8 Credits (ca. $0.118) | Schnelle Iteration |
| V6 Wild | `suno-v6-wild-beta` | 8 Credits (ca. $0.118) | Mutigerer musikalischer Ausdruck |

## Wie verwendet man die EvoLink AI Music API?

Die Nutzung der EvoLink AI Music API umfasst normalerweise vier Schritte:

1. Einen API key bei EvoLink.ai holen
2. Das passende EvoLink AI Music API model auswählen
3. Einen Generierungs-Request an `POST /v1/audios/generations` senden
4. Den Task-Status über `GET /v1/tasks/{task_id}` abfragen, bis das Ergebnis bereit ist

EvoLink AI Music generation ist asynchron. Der Create-Request gibt zuerst eine task ID zurück, danach wird das fertige Audio-Ergebnis abgeholt.

## Request-Modi

### Simple mode
Verwende simple mode, wenn das Modell die Songstruktur automatisch erzeugen soll.

```json
{
  "model": "suno-v6-beta",
  "prompt": "A cheerful summer pop song about road trips and freedom"
}
```

### Custom mode
Verwende custom mode, wenn du title, style, lyrics oder instrumental output genauer steuern willst.

```json
{
  "model": "suno-v6-beta",
  "custom_mode": true,
  "instrumental": false,
  "title": "Summer Dreams",
  "style": "pop, electronic, upbeat",
  "prompt": "[Verse]\nWindows down on the highway tonight\n[Chorus]\nWe are chasing the summer light"
}
```

### Instrumental generation
Wenn du nur instrumentale Ausgabe möchtest, setze `instrumental` auf `true`.

```json
{
  "model": "suno-v6-beta",
  "custom_mode": true,
  "instrumental": true,
  "title": "Skyline Drive",
  "style": "cinematic synthwave, uplifting, driving"
}
```

## Task-Workflow

### 1. Einen Generierungs-Task erstellen

```bash
curl --request POST \
  --url https://api.evolink.ai/v1/audios/generations \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data '{
    "model": "suno-v6-beta",
    "prompt": "A cinematic orchestral song with emotional build-up"
  }'
```

Beispielantwort:

```json
{
  "id": "task-unified-xxx-yyy",
  "object": "audio.generation.task",
  "created": 1774168248,
  "model": "suno-v6-beta",
  "status": "pending",
  "progress": 0,
  "type": "audio"
}
```

### 2. Task-Status abfragen

```bash
curl --request GET \
  --url https://api.evolink.ai/v1/tasks/task-unified-xxx-yyy \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}"
```

Beispiel für eine abgeschlossene Antwort:

```json
{
  "id": "task-unified-xxx-yyy",
  "status": "completed",
  "progress": 100,
  "model": "suno-v6-beta",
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

## Wichtige Parameter

| Parameter | Typ | Bedeutung |
|---|---|---|
| `model` | string | wählt das EvoLink AI Music API model aus |
| `prompt` | string | Prompt- oder Lyrics-Eingabe |
| `custom_mode` | boolean | aktiviert feinere Steuerung |
| `instrumental` | boolean | erzeugt rein instrumentale Ausgabe |
| `title` | string | Songtitel im custom mode |
| `style` | string | Stil- oder Genre-Hinweis |
| `negative_tags` | string | Stile oder Eigenschaften, die vermieden werden sollen |
| `persona_id` | string | verwendet eine zuvor erstellte Persona erneut |

## Kompatibilität von Model-Namen

Ältere Modell-IDs bleiben gültig. Die Zuordnung steht in der [API-Referenz](./docs/api-reference.md#model-ids).

## Weitere EvoLink AI Music API Beispiele nach Sprache

- [Python Example](#evolink-ai-music-api-example-in-python)
- [JavaScript Example](#evolink-ai-music-api-example-in-javascript)
- [TypeScript Example](#evolink-ai-music-api-example-in-typescript)
- [Go Example](#evolink-ai-music-api-example-in-go)

### EvoLink AI Music API Example in Python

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
        "model": "suno-v6-beta",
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

### EvoLink AI Music API Example in JavaScript

```js
const createResp = await fetch("https://api.evolink.ai/v1/audios/generations", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.EVOLINK_API_KEY}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "suno-v6-beta",
    prompt: "An uplifting electronic pop track with bright melodies"
  })
});

const task = await createResp.json();
console.log(task);
```

### EvoLink AI Music API Example in TypeScript

```ts
const response = await fetch("https://api.evolink.ai/v1/audios/generations", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.EVOLINK_API_KEY}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "suno-v6-beta",
    custom_mode: true,
    instrumental: true,
    title: "City Lights",
    style: "cinematic electronic"
  })
});

const data = await response.json();
console.log(data);
```

### EvoLink AI Music API Example in Go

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

  body := []byte(`{"model":"suno-v6-beta","prompt":"A dreamy indie pop song with warm synths"}`)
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

## Beste Prompts für die EvoLink AI Music API

Für bessere Ergebnisse mit der EvoLink AI Music API sollten Prompts folgende Punkte beschreiben:

- genre
- mood
- instruments
- vocal style
- tempo
- production feel

Beispiel-Prompt:

```text
A dreamy indie pop song with soft female vocals, warm analog synths, gentle drums, and an emotional cinematic chorus
```

Wenn du Lyrics schreibst, verwende Tags wie `[Verse]`, `[Chorus]` und `[Bridge]`, um die Struktur zu organisieren.

## Häufige Anwendungsfälle

Die EvoLink AI Music API kann verwendet werden für:

- KI-Musik-Apps
- creator tools
- lyric-to-song workflows
- Hintergrundmusik für Social Videos
- Spiele-Prototypen
- Podcast-Intros und Outros
- Branded Content
- KI-gestützte Content-Automation-Pipelines

## FAQ

### Was ist die EvoLink AI Music API?
Die EvoLink AI Music API ist eine KI-Musik-API zum Erstellen von Songs, Vocals und Instrumentals aus Prompts oder Lyrics.

### Wie viel kostet die EvoLink AI Music API?
Alle drei Modelle kosten 8 Credits (ca. $0.118) pro Generierung, unabhängig von der Titellänge.

### Welches EvoLink AI Music API model ist das beste?
Beginne mit V6. Wähle Mini für schnelle Iterationen oder Wild für einen mutigeren Klang.

### Ist die EvoLink AI Music API synchron?
Nein. EvoLink AI Music API-Generierung ist asynchron. Zuerst erstellst du einen Task, anschließend fragst du den Status über `GET /v1/tasks/{task_id}` ab.

### Kann ich mit der EvoLink AI Music API instrumentale Musik erzeugen?
Ja. Setze `instrumental` auf `true`, typischerweise zusammen mit `custom_mode`.

### Kann ich Lyrics mit der EvoLink AI Music API verwenden?
Ja. Im custom mode kann das Feld `prompt` als Lyrics-Eingabe verwendet werden.

## Verwandte Links

- [EvoLink AI Music API Pricing](https://evolink.ai/ai-music-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api)
- [Get API Key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)
- [Official Documentation](https://evolink.ai/docs/en/api-manual/audio-series/evolink-ai-music/evolink-ai-music-generation?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api)

## License

MIT
