// ADDED: the chat pages' agent routes (no React Native chat page shows an agent: each one is the
// quickstart's ClaudeAgentAdapter), one POST route per page, with the quickstart agent-server.ts's SSE
// handler. Mounted by rn-server.ts.
import express from "express";
import { randomUUID } from "node:crypto";
import { EventType, type RunAgentInput } from "@ag-ui/core";
import { EventEncoder } from "@ag-ui/encoder";
import { agent as prebuiltComponents } from "./pages/prebuilt-components.js";
import { agent as markdown } from "./pages/markdown.js";
import { agent as headlessUi } from "./pages/headless-ui.js";
import { agent as multimodalAttachments } from "./pages/multimodal-attachments.js";
import { agent as programmaticControl } from "./pages/programmatic-control.js";

export function mountChat(app: express.Express) {

const agents = {
  "prebuilt-components": prebuiltComponents,
  markdown,
  "headless-ui": headlessUi,
  "multimodal-attachments": multimodalAttachments,
  "programmatic-control": programmaticControl,
};

for (const [id, agent] of Object.entries(agents)) {
  app.post(`/${id}`, (req, res) => {
    const input = req.body as RunAgentInput;
    const runId = input.runId ?? randomUUID();
    const threadId = input.threadId ?? randomUUID();
    const encoder = new EventEncoder();

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    agent.run({ ...input, runId, threadId }).subscribe({
      next: (event) => res.write(encoder.encodeSSE(event)),
      error: (error) => {
        const message = error instanceof Error ? error.message : String(error);
        res.write(encoder.encodeSSE({ type: EventType.RUN_ERROR, runId, threadId, message }));
        res.end();
      },
      complete: () => res.end(),
    });
  });
}

}
