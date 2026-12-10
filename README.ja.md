[English](./README.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Español](./README.es.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Türkçe](./README.tr.md) | [Русский](./README.ru.md)

# Awesome EvoLink AI Music API: 価格、モデル、サンプル、統合ガイド

<p align="center">
  <a href="https://evolink.ai/ai-music-api?utm_source=github&utm_medium=banner&utm_campaign=awesome-suno-api">
    <img src="./assets/banner.jpg" alt="Record player with musical notes" width="100%" />
  </a>
</p>

この実践向けリポジトリは、開発者が EvoLink AI Music API pricing を理解し、model を比較し、1 回の API 呼び出しで AI music generation を導入できるようにするためのものです。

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

## Quick Start: 1 回の API 呼び出しで EvoLink AI Music API を導入

1 回の API 呼び出しで EvoLink AI Music API を使えます。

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
  <a href="https://evolink.ai/ai-music-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api">EvoLink AI Music API Pricing を見る</a> ·
  <a href="https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill">API Key を取得</a> ·
  <a href="https://evolink.ai/docs/en/api-manual/audio-series/evolink-ai-music/evolink-ai-music-generation?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api">API ドキュメントを読む</a>
</p>

## EvoLink AI Music API とは？

EvoLink AI Music API は、テキスト prompt から楽曲、ボーカル、lyrics ベースのトラック、instrumental music を生成できる AI 音楽生成 API です。EvoLink.ai を通じて、開発者は統一 API、透明な pricing、本番向けの統合方法で EvoLink AI Music generation を利用できます。

このリポジトリは次のような開発者向けです。

- EvoLink AI Music API pricing を理解したい
- EvoLink AI Music API models を比較したい
- 品質、速度、コストに応じて最適な model を選びたい
- 音楽アプリ、creator tools、AI workflows に EvoLink AI Music API を統合したい

## EvoLink AI Music API のモデルと料金

| モデル | モデル ID | 生成 1 回あたりの料金 | 適した用途 |
|---|---|---:|---|
| V6 | `suno-v6-beta` | 8 クレジット（約 $0.118） | 自然なボーカルや細かな音楽表現を求める一般用途 |
| V6 Mini | `suno-v6-mini-beta` | 8 クレジット（約 $0.118） | 短時間での試作 |
| V6 Wild | `suno-v6-wild-beta` | 8 クレジット（約 $0.118） | より大胆な音楽表現 |

## EvoLink AI Music API の使い方

EvoLink AI Music API の利用は通常 4 ステップです。

1. EvoLink.ai で API key を取得する
2. 適切な EvoLink AI Music API model を選ぶ
3. `POST /v1/audios/generations` に生成リクエストを送る
4. `GET /v1/tasks/{task_id}` で結果が準備できるまで task status を確認する

EvoLink AI Music generation は非同期です。create request はまず task ID を返し、その後に完成した音声結果を取得します。

## リクエストモード

### Simple mode
曲の構成をモデルに自動生成させたい場合は simple mode を使います。

```json
{
  "model": "suno-v6-beta",
  "prompt": "A cheerful summer pop song about road trips and freedom"
}
```

### Custom mode
title、style、lyrics、instrumental output を細かく制御したい場合は custom mode を使います。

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
instrumental 出力が必要な場合は `instrumental` を `true` に設定します。

```json
{
  "model": "suno-v6-beta",
  "custom_mode": true,
  "instrumental": true,
  "title": "Skyline Drive",
  "style": "cinematic synthwave, uplifting, driving"
}
```

## タスクフロー

### 1. 生成タスクを作成する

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

レスポンス例：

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

### 2. タスク状態を確認する

```bash
curl --request GET \
  --url https://api.evolink.ai/v1/tasks/task-unified-xxx-yyy \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}"
```

完了時のレスポンス例：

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

## 重要なパラメータ

| パラメータ | 型 | 役割 |
|---|---|---|
| `model` | string | EvoLink AI Music API model を選択する |
| `prompt` | string | prompt または lyrics 入力 |
| `custom_mode` | boolean | 詳細制御を有効にする |
| `instrumental` | boolean | instrumental のみを生成する |
| `title` | string | custom mode での曲タイトル |
| `style` | string | スタイルやジャンルのガイド |
| `negative_tags` | string | 避けたいスタイルや特徴 |
| `persona_id` | string | 以前作成した Persona を再利用する |

## Model 名の互換性

以前のモデル ID も引き続き使えます。対応するモデルは [API リファレンス](./docs/api-reference.md#model-ids) を参照してください。

## 言語別の EvoLink AI Music API サンプル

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

## EvoLink AI Music API のための良い Prompt

より良い EvoLink AI Music API の出力を得るには、prompt に以下を含めると効果的です。

- genre
- mood
- instruments
- vocal style
- tempo
- production feel

prompt の例：

```text
A dreamy indie pop song with soft female vocals, warm analog synths, gentle drums, and an emotional cinematic chorus
```

lyrics を書く場合は、`[Verse]`、`[Chorus]`、`[Bridge]` のようなタグで構造を整理してください。

## よくあるユースケース

EvoLink AI Music API は次の用途に利用できます。

- AI 音楽アプリ
- creator tools
- lyric-to-song workflows
- ソーシャル動画の背景音楽
- ゲームのプロトタイプ
- ポッドキャストのイントロ / アウトロ
- ブランド向けコンテンツ生成
- AI コンテンツ自動化パイプライン

## FAQ

### EvoLink AI Music API とは何ですか？
EvoLink AI Music API は、prompt や lyrics から楽曲、ボーカル、instrumental を生成できる AI 音楽生成 API です。

### EvoLink AI Music API の料金はいくらですか？
3 モデルとも、曲の長さにかかわらず生成 1 回あたり 8 クレジット（約 $0.118）です。

### どの EvoLink AI Music API model が最適ですか？
まずは V6 をお試しください。素早く試作するなら Mini、より大胆な表現なら Wild が適しています。

### EvoLink AI Music API は同期ですか？
いいえ。EvoLink AI Music API の生成は非同期です。まず task を作成し、その後 `GET /v1/tasks/{task_id}` で状態を確認します。

### EvoLink AI Music API で instrumental music は生成できますか？
はい。`instrumental` を `true` に設定してください。通常は `custom_mode` と一緒に使います。

### EvoLink AI Music API で lyrics を使えますか？
はい。custom mode では `prompt` フィールドを lyrics 入力として使えます。

## 関連リンク

- [EvoLink AI Music API Pricing](https://evolink.ai/ai-music-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api)
- [Get API Key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=suno-api-skill)
- [Official Documentation](https://evolink.ai/docs/en/api-manual/audio-series/evolink-ai-music/evolink-ai-music-generation?utm_source=github&utm_medium=readme&utm_campaign=awesome-suno-api)

## License

MIT
