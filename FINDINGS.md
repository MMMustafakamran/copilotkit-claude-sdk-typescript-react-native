# Findings: CopilotKit docs, Claude Agent SDK (TypeScript) + React Native

Open doc defects for https://docs.copilotkit.ai/react-native/claude-sdk-typescript, found by following each page verbatim in this harness (Android emulator; iOS not tested). Statuses are not probe-confirmed yet (`"probed": false` in `assignment.json`).

Stack: `@copilotkit/react-native` 1.90.2 (declared ^1.90.2), `@copilotkit/runtime` 1.90.2, `@ag-ui/client` 1.0.5, React Native 0.88.1 (React Native CLI), React 19.3.0, Expo 58.0.26 (Expo modules), `react-native-streamdown` 0.3.0, `react-native-worklets` 0.14.0, `@babel/core` 7.29.13 (pinned) · agent (`agent/package-lock.json`): `@ag-ui/claude-agent-sdk` 0.0.9, `@anthropic-ai/claude-agent-sdk` 0.3.306, `@anthropic-ai/sdk` 1.11.0, `@ag-ui/core` / `@ag-ui/encoder` 1.0.5, express 5.3.0, tsx 4.23.15 · model `claude-haiku-5-5` while building (the doc's `claude-opus-4-8`) · Node 26.7.0, npm 12 · Android emulator API 36 (x86_64) · Microsoft Windows 11 Pro · docs snapshot 2026-11-30.

### [Quickstart](https://docs.copilotkit.ai/react-native/claude-sdk-typescript)

**Dev blockers**

**#1 The quickstart never connects a Claude Agent SDK agent.** The page sits under Claude Agent SDK (TypeScript), but its only runtime registers CopilotKit's built-in agent on OpenAI; there is no install of `@ag-ui/claude-agent-sdk`, no agent server and no runtime registration.
- **Doc:** `import { BuiltInAgent, CopilotRuntime } from "@copilotkit/runtime/v2";` and `default: new BuiltInAgent({` in `server.ts`; the run step is `export OPENAI_API_KEY=sk-...`.
- **Result:** following the page gives a chat on the built-in agent, never on Claude. To use Claude a reader has to find the agent server elsewhere (`ClaudeAgentAdapter` on express, from the web TypeScript quickstart) and wire it into the runtime with `HttpAgent` from `@ag-ui/client`, a package no install step names.
- **Confirmed by harness:** every guide page with agent code runs on `HttpAgent` in an `ADDED:` runtime (`MyCopilotApp/runtime/pages-server.ts`) pointing at `agent/src/rn-server.ts`; the web TypeScript quickstart's `agent-server.ts` is kept in `agent/src/` (verbatim except the model).

**Minor notes**
- #21 The web TypeScript quickstart's install line (the only place the Claude agent packages are installed) fails: `npm install @anthropic-ai/claude-agent-sdk@^0.2.58 ... @ag-ui/claude-agent-sdk` → `ERESOLVE` (`@ag-ui/claude-agent-sdk` 0.0.9 peers `@anthropic-ai/claude-agent-sdk` 0.3.306 exactly). The harness installs 0.3.306.

### [Prebuilt Components](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/prebuilt-components)

**Minor notes**
- #3 The `/components` chat needs `@gorhom/bottom-sheet`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-streamdown` (+ its peers `react-native-worklets`, `react-native-enriched-markdown`, `remend`); the page lists them in a table but gives no install command. Same gap on Markdown, Frontend Tools, Components as Tools, Tool Call Rendering.
- #4 `react-native-streamdown` needs its Worklets Bundle Mode setup (Babel plugin + Metro config); the page only says to follow the library's guide.
- #14 A fresh install today resolves `@babel/core` / `@babel/traverse` 7.29.16, with which replies rendered by `@copilotkit/react-native/components` crash (`[Worklets] Tried to synchronously call a Remote Function`). The harness pins 7.29.13 / 7.29.14.

### [Markdown Rendering](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/custom-look-and-feel/markdown)

**Minor notes**
- #5 The message list the snippets plug into is left to the reader ("use it for assistant text in your message list"; Multimodal Attachments: `{/* Your message list goes here. */}`, and its install step is Expo-only, `npx expo install expo-document-picker expo-file-system`, on a bare React Native app). The harness adds a minimal list.

### [Tool Call Rendering](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/generative-ui/tool-rendering)

**Minor notes**
- #8 The TypeScript agent uses `normalizeClaudeAgentSdkModel`, `zodShapeFromJsonSchema`, `Emit` and `ExecuteTool` without defining or importing them, and shows no route; the harness fills them in (`agent/src/pages/_genui-harness.ts`).

### [State Rendering](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/generative-ui/state-rendering)

**Dev blockers**

**#17 The progress panel reads state the page's agent never writes.** `ResearchProgress` reads `status` / `draft` / `completed` / `total` from agent `researcher`; the TypeScript backend on the page is the Shared State notes agent (`set_notes`, `notes` / `preferences`) on `agentId: "claude-sdk-typescript"`, and its `runAgenticLoop` is never shown.
- **Doc:** `agentId: "researcher",` in the panel; the agent's only tool is `set_notes`.
- **Result:** nothing on the page writes the keys the panel shows, so the panel stays at its idle state while the agent answers in the chat.

### [Shared State](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/shared-state)

**Dev blockers**

**#9 The TypeScript agent is fragments of a loop the page never shows.** The route calls `runAgenticLoop`, which calls `runWithClaudeAgentSdk` and `executeBackendTool`; none of them is shown, and the "direct Anthropic Messages API fallback" the page names is never given.
- **Doc:** `await runAgenticLoop(req, res, {` in `agent_server.ts`; "Compatible requests use `runWithClaudeAgentSdk`. Requests with aimock content use the direct Anthropic Messages API fallback."
- **Result:** the page's agent cannot run as published; a reader has to write the loop, the runner and the tool executor.
- **Confirmed by harness:** with `runAgenticLoop` / `runWithClaudeAgentSdk` / `executeBackendTool` written by hand (`agent/src/pages/shared-state.ts`) the notes card can update.

### [State Streaming](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/shared-state/streaming)

**Dev blockers**

**#18 Only one branch of the streaming handler is shown.** The page shows the `if (activeToolCallName === "write_document")` branch and says it "runs inside the streamed tool-argument handler"; the handler, the route and the `write_document` executor are never shown, and a second helper, `emitStreamingDocumentState`, does the same job with no word on which to use.
- **Doc:** "This branch runs inside the streamed tool-argument handler."
- **Result:** the backend can't be built from the page.
- **Confirmed by harness:** with the handler, route and `write_document` executor written by hand (`agent/src/pages/state-streaming.ts`) the document can stream.

### [HITL Overview](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/human-in-the-loop)

**Dev blockers**

**#10 Tapping a time slot never completes the meeting.** The page's `useMeetingApproval` card should send the picked slot back and the agent should confirm it.
- **Doc:** "Ask the agent to book a meeting with Alex about the launch. The card appears in the chat. Tap a slot, and the agent confirms the time you picked."
- **Result:** the card "Pick a time for ..." with "Tue 9 AM" / "Wed 2 PM" / "None of these work" appears, but tapping a slot sends nothing back to the agent: no `Done:` line and no confirmation. The cause is in the page's React Native sample, not the agent (approximate status, to be confirmed by probe).

**Minor notes**
- #23 The "Model approvals as async frontend tools" step shows a web snippet (`page.tsx - useHumanInTheLoop`, `agentId: "hitl-in-chat"`, `name: "book_call"`, `<TimePickerCard>` never shown) next to the React Native `schedule_meeting` hook; the harness runs the React Native hook.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/human-in-the-loop/useInterrupt)

**Minor notes**
- #24 "The backend: agent instructed to call the frontend tool" has no code: the snippet renders empty (`snippet skipped: region 'backend-tool-call' missing`). The harness runs the frontend tool on the quickstart's Claude agent.

### [Headless Interrupts](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/human-in-the-loop/headless)

**Minor notes**
- #13 `./src/ChatScreen` is imported but never shown (the quickstart's chat is used).

### [Governed Action Approval UI](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/human-in-the-loop/governed-actions)

**Minor notes**
- #12 The interrupt path's only agent is LangGraph Python (`from langgraph.types import interrupt`); the page is run with its `useHumanInTheLoop` path on the quickstart's runtime.

### [Sub-agents](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/multi-agent/subagents)

**Dev blockers**

**#16 No run loop and no React Native delegation log.** The page gives the supervisor prompt, sub-agent prompts and `SUBAGENT_TOOL_SCHEMAS`, but not the loop that calls the sub-agents and writes `delegations`, and the frontend section is one sentence with no code.
- **Doc:** "On the frontend, the delegation log is a reactive render of the `delegations` slot."
- **Result:** nothing to run and nothing to render; the reader has to write both sides.
- **Confirmed by harness:** a hand-written sub-agent call + `delegations` write (`agent/src/pages/subagents.ts`) and a hand-written `DelegationLog` (`MyCopilotApp/pages/subagents/App.tsx`).

### [Agent Config](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/agent-config)

**Dev blockers**

**#20 No React Native frontend, and three possible config channels.** The page has the TypeScript prompt builder only; there is no React Native code to set the config, and it names shared state, `useAgentContext` and `forwardedProps` as the way in.
- **Doc:** "The Claude Agent SDK demo reads configuration from shared state and folds it into the system prompt." vs "Most agents read the config from the context that the UI publishes with `useAgentContext`."
- **Result:** the reader has to guess the frontend and how the backend reads it.
- **Confirmed by harness:** a hand-written `AgentConfigPanel` + `latestValidConfig` (reads `useAgentContext`).

### [WebMCP](https://docs.copilotkit.ai/react-native/claude-sdk-typescript/webmcp)

**Build-only**
- #15 The snippet calls `searchOrders(status)`, never defined (TS2304). The page itself says WebMCP registration is a no-op on React Native.
