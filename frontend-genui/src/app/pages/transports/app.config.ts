// Doc: https://docs.copilotkit.ai/agno/generative-ui/components/transports, "Tool transport", Angular
// tab: `provideGenerativeUI({ ui: standardUI }),`, verbatim. The providers around it are the Standard catalog
// page's. "Your agent must use the tools and the context entries of the run. The built-in agent does this. For a
// LangChain Python agent, add CopilotKitMiddleware": nothing is said for Agno. The quickstart Agno agent
// (backend/agent_server.py) is unchanged: Agno's AGUI interface forwards the run's tools and context itself.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8422/api/copilotkit" }), // ADDED: Agno runtime on 8422
    provideGenerativeUI({ ui: standardUI }),
  ],
};
