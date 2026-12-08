/**
 * ADDED: the runtime for every Components and surfaces page (Components, Surfaces, Catalogs, Standard catalog,
 * State and actions, Theming, Transports, Markdown mode, Adopt from A2UI). Owner's instruction: use the Agno
 * agent and runtime, not the Try it's built-in agent. The Components page allows it: "Already have CopilotKit
 * running? Do step 3 only. Your runtime needs no change ... Your agent must pass the run's tools and context to
 * its model" (Agno is not named; only the built-in agent and LangChain are). So this is the harness's existing
 * Agno runtime (frontend/server.ts: an HttpAgent on the quickstart Agno agent, backend/agent_server.py, AG-UI at
 * POST /agui), with nothing added for generative UI. Its own process only because frontend/ pins an older
 * @copilotkit/runtime and enables the A2UI middleware; this one is the latest runtime a new reader installs.
 * Ports: 8422 (harness), Agno agent 8421 (Agno doc: 8000). Override with PORT / AGENT_URL.
 */
import { createServer } from "node:http";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { HttpAgent } from "@ag-ui/client";

const agentUrl = process.env["AGENT_URL"] ?? "http://localhost:8421/agui"; // CHANGED: Agno AgentOS AG-UI endpoint, port 8421 (doc: 8000)

const runtime = new CopilotRuntime({
  agents: {
    default: new HttpAgent({ url: agentUrl }), // the id <copilot-chat /> uses
  },
  runner: new InMemoryAgentRunner(),
});

const port = Number(process.env["PORT"] ?? 8422); // CHANGED: harness port 8422
createServer(createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true })).listen(port, () => {
  console.log(`Agno Copilot Runtime listening at http://localhost:${port}/api/copilotkit (agent: ${agentUrl})`);
});
