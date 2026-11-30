// ADDED: agent routes for the shared-state, headless interrupts, sub-agents and agent-config pages; each
// page's doc code lives in src/pages/<id>.ts. Modelled on agent-server.ts. Mounted by rn-server.ts.
import express from "express";
import { registerSharedState } from "./pages/shared-state.js";
import { registerAgentReadonly } from "./pages/agent-readonly.js";
import { register as registerHitlHeadless } from "./pages/hitl-headless.js";
import { registerSubagents } from "./pages/subagents.js";
import { registerStateStreaming } from "./pages/state-streaming.js";
import { registerAgentConfig } from "./pages/agent-config.js";

export function mountState(app: express.Express) {

registerSharedState(app); // POST /shared-state-read-write (the doc's own path)
registerAgentReadonly(app); // POST /agent-readonly
registerHitlHeadless(app); // POST /hitl-headless
registerSubagents(app); // POST /subagents
registerStateStreaming(app); // POST /state-streaming
registerAgentConfig(app); // POST /agent-config

}
