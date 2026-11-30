# ADDED: the Angular quickstart (docs.copilotkit.ai/angular/agno, "Connect the selected agent backend")
# is only a callout: it shows no Agno agent, no server and no start command (FINDINGS.md #1). This file
# is the Agno quickstart's main.py ("Expose your agent via AG-UI", docs.copilotkit.ai/agno/quickstart),
# verbatim except the lines tagged below. The file is named agent_server.py like the Sub-agents
# page's Code tab server, so the module name in serve() changes with it.
from agno.agent import Agent
from agno.db.sqlite import SqliteDb  # ADDED: frontend tools need a db (see below)
from agno.models.openai import OpenAIChat
from agno.os import AgentOS
from agno.os.interfaces.agui import AGUI

from src.agents.subagents import agent as subagents_supervisor  # CHANGED: Sub-agents page agent (src/agents/subagents.py, verbatim)

agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),
    description="A helpful assistant that can answer questions and provide information.",
    instructions="Be helpful and friendly. Format your responses using markdown where appropriate.",
    db=SqliteDb(db_file="tmp/agno.db"),  # ADDED: without a db every frontend tool run ends with "Frontend tool resume requires a database"; no Angular page says so (FINDINGS.md)
)

agent_os = AgentOS(
    agents=[agent, subagents_supervisor],  # CHANGED: Sub-agents supervisor registered next to the quickstart agent
    interfaces=[
        AGUI(agent=agent),
        AGUI(agent=subagents_supervisor, prefix="/subagents"),  # CHANGED: Sub-agents page, POST /subagents/agui
    ],
)
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="agent_server:app", port=8421, reload=True)  # CHANGED: module agent_server (doc: main), port 8421 (doc: 8000)
