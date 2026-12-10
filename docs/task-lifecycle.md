# EvoLink AI Music Task Lifecycle

EvoLink AI Music generation is asynchronous.

1. Create a task with `POST /v1/audios/generations`.
2. Store the returned `id`.
3. Poll `GET /v1/tasks/{task_id}` or receive a callback.
4. Stop when status is `completed` or `failed`.
5. Save completed `audio_url` or `results` URLs to your own storage.

Common statuses:

| Status | Meaning |
|---|---|
| `pending` | Task was accepted and queued. |
| `running` | Generation is in progress. |
| `completed` | Result data is ready. |
| `failed` | The task cannot complete; inspect `error.code` and `error.message`. |

Always set a polling timeout. The complete examples in this repository stop after a bounded number of attempts.
