// ADDED: one agent server for every guide page (port 8353), modelled on the quickstart's agent-server.ts
// (express, dotenv, GET /health, port from AGENT_PORT). No React Native page shows a Claude Agent SDK server;
// each page's agent code lives in src/pages/<id>.ts, one POST route per page (rn-chat.ts, rn-genui.ts,
// rn-state.ts). The page runtimes (MyCopilotApp/runtime/pages-server.ts) reach it with HttpAgent.
import "dotenv/config"; // first, so agent/.env (CLAUDE_MODEL) is read before the page modules build their agents
import express from "express";
import { mountChat } from "./rn-chat.js";
import { mountGenui } from "./rn-genui.js";
import { mountState } from "./rn-state.js";

const app = express();
app.use(express.json({ limit: "10mb" }));

mountChat(app);
mountGenui(app);
mountState(app);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

const port = Number(process.env.AGENT_PORT ?? 8353); // CHANGED: harness port (the quickstart's default is 8000)
app.listen(port, () => {
  console.log(`Claude Agent SDK page agents listening on http://localhost:${port}`);
});
