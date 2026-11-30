// ADDED: Copilot Runtime for the guide pages (port 8352). No React Native page shows a runtime that
// serves a Claude Agent SDK agent: the quickstart's server.ts registers a BuiltInAgent only. This is that
// server.ts runtime with its BuiltInAgent swapped for the page's Claude agent (HttpAgent pointing at the
// agent server, agent/src/rn-server.ts on 8353; the wiring is the Backend section's "Connect AG-UI agents").
// One runtime per page, mounted at /api/<page-id>/copilotkit, with the page's agent under the id the
// page's chat and hooks use (`default`; `researcher` on State Rendering, whose chat uses agentName="researcher").
// Built like server.ts (createCopilotNodeListener, cors: true).
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

const AGENT_SERVER = process.env.AGENT_SERVER_URL ?? "http://localhost:8353";
const PAGES: Record<string, { path: string; ids?: string[] }> = {
  "prebuilt-components": { path: "/prebuilt-components" },
  markdown: { path: "/markdown" },
  "headless-ui": { path: "/headless-ui" },
  "multimodal-attachments": { path: "/multimodal-attachments" },
  "frontend-tools": { path: "/frontend-tools" },
  "tool-based": { path: "/tool-based" },
  "tool-rendering": { path: "/tool-rendering" },
  // the page's own route, POST /shared-state-read-write, mounted under /state-rendering
  "state-rendering": { path: "/state-rendering/shared-state-read-write", ids: ["researcher"] },
  // the doc's agent_server.ts route path
  "shared-state": { path: "/shared-state-read-write" },
  "shared-state-rendering": { path: "/shared-state-rendering" },
  "state-streaming": { path: "/state-streaming" },
  "agent-readonly": { path: "/agent-readonly" },
  hitl: { path: "/hitl" },
  "use-interrupt": { path: "/use-interrupt" },
  "hitl-headless": { path: "/hitl-headless" },
  "governed-actions": { path: "/governed-actions" },
  subagents: { path: "/subagents" },
  "programmatic-control": { path: "/programmatic-control" },
  "agent-config": { path: "/agent-config" },
};

type Listener = (req: IncomingMessage, res: ServerResponse) => unknown;
const listeners: [string, Listener][] = Object.entries(PAGES).map(([page, { path, ids }]) => {
  const agents = Object.fromEntries((ids ?? ["default"]).map((id) => [id, new HttpAgent({ url: `${AGENT_SERVER}${path}` })]));
  const runtime = new CopilotRuntime({ agents });
  const basePath = `/api/${page}/copilotkit`;
  return [basePath, createCopilotNodeListener({ runtime, basePath, cors: true }) as Listener];
});

const port = Number(process.env.PORT ?? 8352);
createServer((req, res) => {
  const hit = listeners.find(([prefix]) => (req.url ?? "").startsWith(prefix));
  if (hit) return hit[1](req, res);
  res.writeHead(req.url === "/" ? 200 : 404, { "content-type": "text/plain" });
  res.end(req.url === "/" ? "page runtimes: " + Object.keys(PAGES).join(", ") : "not found");
}).listen(port, () => console.log(`page runtimes listening at http://localhost:${port}/api/<page>/copilotkit`));
