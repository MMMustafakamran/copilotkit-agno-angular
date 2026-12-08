// Doc: https://docs.copilotkit.ai/agno/generative-ui/components/catalogs, "Then give it to the provider",
// Angular tab (src/app/app.config.ts). The page shows only the `providers: [...]` lines.
import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows a providers fragment only
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8422/api/copilotkit" }), // CHANGED: Agno runtime on 8422 (doc: "/api/copilotkit", which Angular does not serve)
    provideGenerativeUI({ ui: shopUI }),
  ],
};
