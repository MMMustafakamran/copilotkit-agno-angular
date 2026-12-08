#!/usr/bin/env bash
# HARNESS: starts every Agno + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8421 Agno AgentOS (backend/agent_server.py: the Agno quickstart's main.py, since the Angular
#        quickstart shows no backend; doc: 8000). AG-UI at POST /agui (quickstart agent) and
#        POST /subagents/agui (Sub-agents supervisor); GET /health.
#   8420 Copilot Runtime (frontend/server.ts; doc: 8200), /threads mount with CopilotKit Intelligence
#   4320 ng serve (doc: 4200)
#   4321 ng serve for frontend-headless/ (Headless UI page only, kept apart so a compile error
#        there can't stop the other pages from building)
#   4322 ng serve for frontend-genui/ (Declarative > Components and surfaces pages, one root provideGenerativeUI per page)
#   8422 frontend-genui/agno-server.ts: Agno runtime (HttpAgent on :8421/agui) for those pages
# Keys: backend/.env (OPENAI_API_KEY), frontend/.env.intelligence (CPK_INTELLIGENCE_API_KEY); see .env.example.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && uv run --env-file .env python agent_server.py > ../logs/backend-8421.log 2>&1) &
echo "waiting for the agent server on :8421 ..."
for _ in $(seq 1 90); do
  curl -sf http://localhost:8421/health > /dev/null 2>&1 && break
  sleep 2
done

(cd frontend && npx tsx server.ts > ../logs/runtime-8420.log 2>&1) &
(cd frontend && npm start > ../logs/angular-4320.log 2>&1) &
(cd frontend-headless && npm start > ../logs/angular-headless-4321.log 2>&1) &  # HARNESS: isolated Headless UI app
# HARNESS: Components and surfaces pages (Agno runtime, latest @copilotkit/runtime; own Angular app).
(cd frontend-genui && npx tsx agno-server.ts > ../logs/genui-runtime-8422.log 2>&1) &
(cd frontend-genui && npm start > ../logs/angular-genui-4322.log 2>&1) &
wait
