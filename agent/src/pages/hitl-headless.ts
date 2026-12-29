// hitl-headless: the page shows React Native frontend code only, no agent code.
// HARNESS (whole file): served by the quickstart's ClaudeAgentAdapter (state-plain.harness.ts).
import type { Express } from "express";
import type { RunAgentInput } from "@ag-ui/core";
import { quickstartAgent, streamAdapter } from "./state-plain.harness.js";

export function register(app: Express) {
  const agent = quickstartAgent(); // one adapter for the server's lifetime, as in the quickstart: it holds the pending frontend tool call between requests
  app.post("/hitl-headless", (req, res) => streamAdapter(res, req.body as RunAgentInput, agent));
}
