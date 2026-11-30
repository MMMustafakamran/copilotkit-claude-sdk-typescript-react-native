// ADDED: agent routes for the shared-state, human-in-the-loop, sub-agents and agent-config pages; each
// page's doc code lives in src/pages/<id>.ts. Modelled on agent-server.ts. Mounted by rn-server.ts.
import express from "express";
import { registerSharedState } from "./pages/shared-state.js";
import { register as registerSharedStateRendering } from "./pages/shared-state-rendering.js";
import { registerAgentReadonly } from "./pages/agent-readonly.js";
import { register as registerHitlHeadless } from "./pages/hitl-headless.js";
import { register as registerGovernedActions } from "./pages/governed-actions.js";
import { registerSubagents } from "./pages/subagents.js";
import { registerStateStreaming } from "./pages/state-streaming.js";
import { registerAgentConfig } from "./pages/agent-config.js";

export function mountState(app: express.Express) {

registerSharedState(app); // POST /shared-state-read-write (the doc's own path)
registerSharedStateRendering(app); // POST /shared-state-rendering
registerAgentReadonly(app); // POST /agent-readonly
registerHitlHeadless(app); // POST /hitl-headless
registerGovernedActions(app); // POST /governed-actions
registerSubagents(app); // POST /subagents
registerStateStreaming(app); // POST /state-streaming
registerAgentConfig(app); // POST /agent-config

}
