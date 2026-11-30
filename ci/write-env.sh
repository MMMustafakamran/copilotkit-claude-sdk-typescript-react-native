#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
# Claude Agent SDK agents (agent/src/rn-server.ts reads agent/.env with dotenv). The Claude Agent SDK runs
# only on Anthropic models: without the secret the server still starts, and every guide page's agent
# fails on its first model call.
{
  if [ -n "${ANTHROPIC_API_KEY:-}" ]; then
    printf 'ANTHROPIC_API_KEY=%s\n' "$ANTHROPIC_API_KEY"
  else
    echo "::warning::secret ANTHROPIC_API_KEY is not set; the Claude Agent SDK pages will fail on their first model call" >&2
  fi
  # CHANGED: cheapest Claude for cost while building (doc uses claude-opus-4-8)
  printf 'CLAUDE_MODEL=%s\n' "claude-haiku-5-5"
} > agent/.env
# The quickstart runtime (doc: export OPENAI_API_KEY=... in the terminal running npx tsx server.ts)
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the quickstart's built-in agent will fail"
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > MyCopilotApp/.env
