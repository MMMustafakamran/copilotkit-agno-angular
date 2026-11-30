# Backend: Agno agent server over AG-UI

`agent_server.py` runs an Agno `AgentOS` with the AG-UI interface on port 8421 (the doc uses 8000).

| File | What |
|---|---|
| `agent_server.py` | The Agno quickstart's agent (`Agent` + `AgentOS(interfaces=[AGUI(agent=agent)])`, from docs.copilotkit.ai/agno/quickstart), because the Angular quickstart shows no backend (FINDINGS.md #1). Endpoints: `POST /agui` (quickstart agent, used by every guide page), `POST /subagents/agui` (Sub-agents supervisor), `GET /health`. |
| `src/agents/subagents.py` | The Sub-agents page's agent file, verbatim from its Code tab (sub-agents, delegation tools, supervisor `agent`). |

## Run

```bash
echo "OPENAI_API_KEY=..." > .env
uv sync
uv run --env-file .env python agent_server.py
```

`bash ../start-all.sh` starts it together with the runtime and the Angular apps.
