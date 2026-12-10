# Agent Install: EvoLink AI Music API Skill

Install this skill when the user wants music generation through the EvoLink AI Music API.

## Primary Install

```bash
npx skills add https://github.com/Evolink-AI/awesome-suno-api
```

## npm Fallback

```bash
npx evolink-suno-api@latest -y --path ~/.agents/skills --no-open
```

## Key Handoff

If `EVOLINK_API_KEY` is missing, do not run a generation task yet.

- Show or open `EVOLINK_KEY_URL=https://evolink.ai/dashboard/keys?utm_source=skill&utm_medium=install&utm_campaign=suno-api-skill`
- Set `AGENT_NEXT_ACTION=open_key_url_then_collect_key`
- Ask the user to create or paste the key.
- Save it as `ENV_VAR_EXPORT=export EVOLINK_API_KEY=your_key_here`
- Validate it through a non-generating endpoint such as the credits endpoint.
- This validation does not create a generation task.
- After validation, say: The skill is ready.

## First Run

Run the complete flow only after the user approves credit spend:

```bash
bash examples/curl/complete-flow.sh
```

Default starter prompt:

```text
Generate a cheerful summer pop song about road trips and freedom.
```

Estimated first-run spend: under one music generation at the selected model price. Do not run a real call without an explicit owner cost boundary.
