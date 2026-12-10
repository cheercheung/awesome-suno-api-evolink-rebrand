#!/usr/bin/env bash
set -euo pipefail

: "${EVOLINK_API_KEY:?Set EVOLINK_API_KEY first}"

PROMPT="${1:-A cheerful summer pop song about road trips and freedom}"
MODEL="${SUNO_MODEL:-suno-v6-beta}"

CREATE_RESPONSE=$(curl -sS --request POST \
  --url "https://api.evolink.ai/v1/audios/generations" \
  --header "Authorization: Bearer ${EVOLINK_API_KEY}" \
  --header "Content-Type: application/json" \
  --header "X-EvoLink-Source: skill" \
  --header "X-EvoLink-Skill: suno-api-skill" \
  --header "X-EvoLink-Package: evolink-suno-api" \
  --header "X-EvoLink-Campaign: suno-api-skill" \
  --header "X-EvoLink-Touchpoint: first-run" \
  --data "{
    \"model\": \"${MODEL}\",
    \"custom_mode\": false,
    \"instrumental\": false,
    \"prompt\": \"${PROMPT}\"
  }")

TASK_ID=$(printf '%s' "$CREATE_RESPONSE" | jq -r '.id // empty')
if [ -z "$TASK_ID" ]; then
  printf 'Create task failed:\n%s\n' "$CREATE_RESPONSE" >&2
  exit 1
fi

for _ in $(seq 1 160); do
  TASK=$(curl -sS --request GET \
    --url "https://api.evolink.ai/v1/tasks/${TASK_ID}" \
    --header "Authorization: Bearer ${EVOLINK_API_KEY}" \
    --header "X-EvoLink-Source: skill" \
    --header "X-EvoLink-Skill: suno-api-skill" \
    --header "X-EvoLink-Package: evolink-suno-api" \
    --header "X-EvoLink-Campaign: suno-api-skill" \
    --header "X-EvoLink-Touchpoint: poll")

  STATUS=$(printf '%s' "$TASK" | jq -r '.status // empty')
  if [ "$STATUS" = "completed" ]; then
    printf '%s\n' "$TASK" | jq .
    exit 0
  fi
  if [ "$STATUS" = "failed" ]; then
    printf 'Task failed:\n%s\n' "$TASK" >&2
    exit 1
  fi
  sleep 3
done

printf 'Timed out waiting for task %s\n' "$TASK_ID" >&2
exit 1
