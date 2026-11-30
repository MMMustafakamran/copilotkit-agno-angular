# Findings: CopilotKit docs, Agno + Angular

Open doc defects for https://docs.copilotkit.ai/angular/agno (Angular pages), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings. Statuses are from reading today's pages; pages marked `"probed": false` in `assignment.json` still wait for their first probe run.

Stack: `@copilotkit/angular` 0.6.0, `@copilotkit/runtime` 1.85.0 (`@copilotkit/core` 1.85.0), `@ag-ui/client` 1.0.4, `@angular/core` 22.1.4 (committed lockfile) · `agno` 3.2.0 (`AgentOS` + `AGUI` interface), `ag-ui-protocol` 1.0.0, FastAPI / uvicorn, model gpt-6-luna · Node 26.7.0, npm 11, Python 3.13 (uv) · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `ng serve` and normal use of the page)

### [A2UI](https://docs.copilotkit.ai/angular/agno/generative-ui/a2ui)
**#6 The catalog the page requires is never defined.**
- **Doc:** "A catalog is required: without one, A2UI stays off even when the runtime enables it", with `catalog: productCatalog,` in `provideCopilotKit`; the catalog snippets also use `dynamicString`, `AcmeBadge` and `PanelComponent`, none of them defined or imported.
- **Result:** the verbatim files don't type-check (`Cannot find name 'productCatalog'`; `npx tsc -p doc-verbatim/a2ui/tsconfig.json` from `frontend/`), and `ng serve` type-checks. Without a catalog the runtime's `a2ui: {}` does nothing on the page: `[CopilotKit] The runtime enables A2UI, but no a2ui.catalog is configured, so A2UI stays off.` and the agent answers in text.

### [Open Generative UI](https://docs.copilotkit.ai/angular/agno/generative-ui/open-generative-ui)
**#8 Only the frontend provider is shown; nothing lets the agent produce sandboxed UI.**
- **Doc:** the whole page is one `app.config.ts`: `provideCopilotKit({ runtimeUrl: "/api/copilotkit", openGenerativeUI: { sandboxFunctions: [setDashboardFilter] } })`, then "Generated code runs in a sandboxed iframe without same-origin access."
- **Result:** the page never shows the runtime or agent side that generates the sandboxed UI (the Copilot Runtime guide lists Open Generative UI as a runtime option, and the Agno agent has no tool for it), so the agent can only answer in plain chat text and no sandbox iframe appears.

### [Sub-agents](https://docs.copilotkit.ai/angular/agno/multi-agent/subagents)
**#13 The Angular delegation log is a class fragment; the only full frontend on the page is React.**
- **Doc:** "Read the selected agent's state through `injectAgentStore`, derive the delegations with `computed`, and register one typed renderer for each sub-agent tool", then a fragment of a Showcase class: `readDelegations(this.agentStore().state())`, `registerRenderToolCall(subAgentRendererConfig(name))`, `private registerSubAgent(name: SubAgentName)`, `if (this.feature === "subagents")`. The Code tab has the Agno agent (`subagents.py` with the supervisor `agent`, and a showcase `agent_server.py`), but its frontend files are `page.tsx`, `delegation-log.tsx` and a Next.js `route.ts`.
- **Result:** `readDelegations`, `subAgentRendererConfig`, `SubAgentName`, `this.agentId` and `this.feature` are never defined, so the Angular snippet doesn't compile as given and the page's main feature, the live delegation log, has to be written by hand for Angular. The Code tab's `agent_server.py` also says the stock Agno AGUI router "does NOT emit" the state, and mounts its own state-aware route; the page text never mentions it.
- **Confirmed by harness:** the Code tab's `subagents.py` (verbatim, `backend/src/agents/subagents.py`), a HARNESS `AGUI(agent=..., prefix="/subagents")` mount, and a HARNESS delegation log in `subagents-chat.component.ts`; the verbatim snippet is kept in `frontend/doc-verbatim/multi-agent-subagents/`.

## Minor notes

- #1 Quickstart: "Connect the selected agent backend" is only a callout ("Continue with the selected backend's Copilot Runtime guide"); no Agno agent, agent server or start command is shown for Angular, and the linked Copilot Runtime guide has only a Next.js route. The harness uses the Agno quickstart's `main.py` (`Agent` + `AgentOS(interfaces=[AGUI(agent=agent)])`) and a Node `createCopilotNodeListener` runtime with an `HttpAgent` to `/agui`.
- Quickstart: `HttpAgent` comes from `@ag-ui/client`, which the install step never adds; AgentOS also needs `python-multipart`, which no install step adds.
- Frontend Tools, Human-in-the-loop, WebMCP: an Agno agent needs a `db` on the `Agent` for frontend tools ("Frontend tool resume requires a database" without one); no Angular page says so. The harness agent has `db=SqliteDb(...)`.
- Prebuilt Components: the page's `AppComponent` mounts `copilot-popup` and `copilot-sidebar` together; both launchers sit on the same spot, so "Click the popup launcher button" opens the sidebar.
- Prebuilt Components, Headless Threads: `agentId="support"` is used without saying it must be registered in the runtime.
- Voice: the "Voice backend setup" link opens the generic /voice page, whose backend is a Next.js route only; `@copilotkit/voice` has no install step.
- Threads Drawer, Headless Threads: the pages never say the thread list needs a CopilotKit Intelligence runtime or where its key goes; `selectedThreadId` is never defined.
- #14 Headless UI: `await this.copilotKit.core.runAgent({ agent })` is type-checked against two `@ag-ui/client` copies (`@copilotkit/angular` 0.6.0 pins its own, `@copilotkit/core` resolves a newer one); when they differ, `ng serve` stops with `TS2739` at that line. The page runs in its own app (`frontend-headless/`) so the other pages still build.
- Shared State: the page shows only the Angular side; an Agno agent keeps the client state as `session_state`, and nothing on the page puts it in the model's context.
- Frontend Tools: no imports; `BackgroundToolArgs` and `resolveGradient` are never defined.
- Components as Tools: no imports and no host component; the card has no styles.
- Tool Call Rendering: the weather tool fetches `/api/weather`, which the page leaves to the reader.
- MCP Apps: only `provideMCPApps()` is shown; the MCP server and the runtime `mcpApps` config are the reader's own.
- MCP Apps, Open Generative UI: `runtimeUrl: "/api/copilotkit"` assumes a same-origin runtime the Angular setup doesn't have.
- Human-in-the-loop: the page never says where `ApprovalToolsService` is provided; its links to "Pausing the Agent for Input" and "Headless Interrupts" open the generic Angular pages, which have no Agno version (`/angular/agno/human-in-the-loop/useInterrupt` redirects back to the overview).
- WebMCP: `searchOrders` is never defined (TS2304).
- Authentication: `readSessionToken()` and `verifySession()` are never defined.
- Sub-agents: links to `/angular/agno/shared-state/streaming`, which redirects to the Shared State page.
- Quickstart "Next steps" links drop `/agno` (e.g. `/angular/prebuilt-components`).

## Build-only
