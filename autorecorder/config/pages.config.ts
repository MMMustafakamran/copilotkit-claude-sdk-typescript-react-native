/**
 * One entry per tested page of https://docs.copilotkit.ai/react-native/claude-sdk-typescript, in sidebar
 * order (in-content pages last). docUrl, demoUrl and the filename are derived from project.config.ts.
 * The route is the mirror's query (`?page=<id>`): actions/android.actions.ts opens that page's screen
 * on the emulator (copilotqa://page/<id>) and the demo window (actions/android-mirror.ts) shows it.
 * Prompts, send labels and extra steps come from tools/probe-prompts.json at take time.
 * Not registered (no screen): Generative UI overview (no code), WebMCP (a no-op on React Native).
 */
import { definePages } from '../core/types';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart', name: "Quickstart", videoName: 'Quickstart',
    docPath: '', route: '?page=quickstart',
    ideFile: 'MyCopilotApp/package.json', startLine: 1, endLine: 68,
    extraTabs: [
      { filePath: 'MyCopilotApp/index.js', startLine: 1, endLine: 8 },
      { filePath: 'MyCopilotApp/server.ts', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/pages/quickstart/App.tsx', startLine: 1, endLine: 16 },
      { filePath: 'MyCopilotApp/pages/quickstart/src/ChatScreen.tsx', startLine: 1, endLine: 82 },
    ],
    prompt: "Say hello in one short sentence.",
  },
  {
    id: 'prebuilt-components', name: "Prebuilt Components", videoName: 'PrebuiltComponents',
    docPath: 'prebuilt-components', route: '?page=prebuilt-components',
    ideFile: 'MyCopilotApp/pages/prebuilt-components/App.tsx', startLine: 1, endLine: 19,
    extraTabs: [
      { filePath: 'agent/src/pages/prebuilt-components.ts', startLine: 1, endLine: 12 },
    ],
    prompt: "What can you do? Answer in one sentence.",
  },
  {
    id: 'markdown', name: "Markdown Rendering", videoName: 'Markdown',
    docPath: 'custom-look-and-feel/markdown', route: '?page=markdown',
    ideFile: 'MyCopilotApp/pages/markdown/src/AssistantBubble.tsx', startLine: 1, endLine: 18,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/markdown/src/ChatScreen.tsx', startLine: 1, endLine: 92 },
      { filePath: 'MyCopilotApp/pages/markdown/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'agent/src/pages/markdown.ts', startLine: 1, endLine: 12 },
    ],
    prompt: "Give me a short markdown list of three fruits with one bold word.",
  },
  {
    id: 'headless-ui', name: "Headless UI", videoName: 'HeadlessUI',
    docPath: 'custom-look-and-feel/headless-ui', route: '?page=headless-ui',
    ideFile: 'MyCopilotApp/pages/headless-ui/src/ChatScreen.tsx', startLine: 1, endLine: 130,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/headless-ui/src/Suggestions.tsx', startLine: 1, endLine: 13 },
      { filePath: 'MyCopilotApp/pages/headless-ui/App.tsx', startLine: 1, endLine: 19 },
      { filePath: 'agent/src/pages/headless-ui.ts', startLine: 1, endLine: 12 },
    ],
    prompt: "Say hello in one short sentence.",
  },
  {
    id: 'multimodal-attachments', name: "Multimodal Attachments", videoName: 'MultimodalAttachments',
    docPath: 'multimodal-attachments', route: '?page=multimodal-attachments',
    ideFile: 'MyCopilotApp/pages/multimodal-attachments/src/ChatScreen.tsx', startLine: 1, endLine: 89,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/multimodal-attachments/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'agent/src/pages/multimodal-attachments.ts', startLine: 1, endLine: 12 },
    ],
    prompt: "What is in this picture?",
  },
  {
    id: 'frontend-tools', name: "Frontend Tools", videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: '?page=frontend-tools',
    ideFile: 'MyCopilotApp/pages/frontend-tools/src/TaskScreen.tsx', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/frontend-tools/App.tsx', startLine: 1, endLine: 18 },
      { filePath: 'agent/src/pages/frontend-tools.ts', startLine: 1, endLine: 42 },
    ],
    prompt: "Show only open tasks.",
  },
  {
    id: 'tool-based', name: "Components as Tools", videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: '?page=tool-based',
    ideFile: 'MyCopilotApp/pages/tool-based/src/BarChart.tsx', startLine: 1, endLine: 39,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-based/src/ChatScreen.tsx', startLine: 1, endLine: 14 },
      { filePath: 'MyCopilotApp/pages/tool-based/App.tsx', startLine: 1, endLine: 14 },
      { filePath: 'agent/src/pages/tool-based.ts', startLine: 1, endLine: 42 },
    ],
    prompt: "Show me a bar chart of quarterly sales.",
  },
  {
    id: 'tool-rendering', name: "Tool Call Rendering", videoName: 'ToolCallRendering',
    docPath: 'generative-ui/tool-rendering', route: '?page=tool-rendering',
    ideFile: 'MyCopilotApp/pages/tool-rendering/src/WeatherCard.tsx', startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-rendering/src/ToolCallCard.tsx', startLine: 1, endLine: 20 },
      { filePath: 'MyCopilotApp/pages/tool-rendering/App.tsx', startLine: 1, endLine: 24 },
      { filePath: 'agent/src/pages/tool-rendering.ts', startLine: 1, endLine: 146 },
      { filePath: 'agent/src/pages/_genui-harness.ts', startLine: 1, endLine: 35 },
    ],
    prompt: "What is the weather in San Francisco?",
  },
  {
    id: 'state-rendering', name: "State Rendering", videoName: 'StateRendering',
    docPath: 'generative-ui/state-rendering', route: '?page=state-rendering',
    ideFile: 'MyCopilotApp/pages/state-rendering/src/ResearchProgress.tsx', startLine: 1, endLine: 30,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/state-rendering/App.tsx', startLine: 1, endLine: 18 },
      { filePath: 'agent/src/pages/state-rendering.ts', startLine: 1, endLine: 262 },
    ],
    prompt: "Write a short report on electric cars.",
  },
  {
    id: 'shared-state', name: "Shared State", videoName: 'SharedState',
    docPath: 'shared-state', route: '?page=shared-state',
    ideFile: 'MyCopilotApp/pages/shared-state/src/NotesCard.tsx', startLine: 1, endLine: 36,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/shared-state/src/LanguageButton.tsx', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/pages/shared-state/App.tsx', startLine: 1, endLine: 21 },
      { filePath: 'agent/src/pages/shared-state.ts', startLine: 1, endLine: 447 },
    ],
    prompt: "Remember that I like hiking.",
  },
  {
    id: 'shared-state-rendering', name: "Render agent state in your app", videoName: 'RenderingInApp',
    docPath: 'shared-state/rendering-in-app', route: '?page=shared-state-rendering',
    ideFile: 'MyCopilotApp/pages/shared-state-rendering/src/TaskBoard.tsx', startLine: 1, endLine: 59,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/shared-state-rendering/App.tsx', startLine: 1, endLine: 24 },
      { filePath: 'agent/src/pages/shared-state-rendering.ts', startLine: 1, endLine: 9 },
    ],
    prompt: "Add a task called \"Write the launch post\".",
  },
  {
    id: 'state-streaming', name: "State Streaming", videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: '?page=state-streaming',
    ideFile: 'MyCopilotApp/pages/state-streaming/src/DocumentView.tsx', startLine: 1, endLine: 20,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/state-streaming/App.tsx', startLine: 1, endLine: 19 },
      { filePath: 'agent/src/pages/state-streaming.ts', startLine: 1, endLine: 184 },
    ],
    prompt: "Write a short poem about the sea.",
  },
  {
    id: 'agent-readonly', name: "Agent Read-Only Context", videoName: 'AgentReadonly',
    docPath: 'shared-state/agent-readonly', route: '?page=agent-readonly',
    ideFile: 'MyCopilotApp/pages/agent-readonly/src/ProfileScreen.tsx', startLine: 1, endLine: 29,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/agent-readonly/App.tsx', startLine: 1, endLine: 31 },
      { filePath: 'agent/src/pages/agent-readonly.ts', startLine: 1, endLine: 24 },
    ],
    prompt: "What is my name?",
  },
  {
    id: 'hitl', name: "HITL Overview", videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '?page=hitl',
    ideFile: 'MyCopilotApp/pages/hitl/src/MeetingApproval.tsx', startLine: 1, endLine: 44,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/hitl/App.tsx', startLine: 1, endLine: 22 },
    ],
    prompt: "Book a meeting with Alex about the launch.",
  },
  {
    id: 'use-interrupt', name: "Pausing the Agent for Input", videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: '?page=use-interrupt',
    ideFile: 'MyCopilotApp/pages/use-interrupt/src/MeetingChat.tsx', startLine: 1, endLine: 25,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/use-interrupt/App.tsx', startLine: 1, endLine: 12 },
    ],
    prompt: "Book a call with Alice about onboarding.",
  },
  {
    id: 'hitl-headless', name: "Headless Interrupts", videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '?page=hitl-headless',
    ideFile: 'MyCopilotApp/pages/hitl-headless/src/MeetingRequestPanel.tsx', startLine: 1, endLine: 50,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/hitl-headless/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'MyCopilotApp/pages/hitl-headless/src/ChatScreen.tsx', startLine: 1, endLine: 3 },
    ],
    prompt: "Book a meeting about the Q3 roadmap.",
  },
  {
    id: 'governed-actions', name: "Governed Action Approval UI", videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '?page=governed-actions',
    ideFile: 'MyCopilotApp/pages/governed-actions/src/GovernedActionTool.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionCard.tsx', startLine: 1, endLine: 56 },
      { filePath: 'MyCopilotApp/pages/governed-actions/src/Governed.tsx', startLine: 1, endLine: 7 },
      { filePath: 'agent/src/pages/governed-actions.ts', startLine: 1, endLine: 49 },
    ],
    prompt: "Send an email to alex@example.com saying the launch moved to Friday. Ask for my approval first.",
  },
  {
    id: 'subagents', name: "Sub-agents", videoName: 'Subagents',
    docPath: 'multi-agent/subagents', route: '?page=subagents',
    ideFile: 'agent/src/pages/subagents.ts', startLine: 1, endLine: 162,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/subagents/App.tsx', startLine: 1, endLine: 33 },
    ],
    prompt: "Research electric cars and write a short summary.",
  },
  {
    id: 'programmatic-control', name: "Programmatic Control", videoName: 'ProgrammaticControl',
    docPath: 'programmatic-control', route: '?page=programmatic-control',
    ideFile: 'MyCopilotApp/pages/programmatic-control/src/AgentTrigger.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/programmatic-control/src/useMeetingRequest.ts', startLine: 1, endLine: 29 },
      { filePath: 'MyCopilotApp/pages/programmatic-control/App.tsx', startLine: 1, endLine: 51 },
      { filePath: 'agent/src/pages/programmatic-control.ts', startLine: 1, endLine: 12 },
    ],
    prompt: "Run agent (the page button sends the doc message)",
  },
  {
    id: 'agent-config', name: "Agent Config", videoName: 'AgentConfig',
    docPath: 'agent-config', route: '?page=agent-config',
    ideFile: 'agent/src/pages/agent-config.ts', startLine: 1, endLine: 110,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/agent-config/src/AgentConfigPanel.tsx', startLine: 1, endLine: 39 },
      { filePath: 'MyCopilotApp/pages/agent-config/App.tsx', startLine: 1, endLine: 19 },
    ],
    prompt: "Explain what an API is.",
  },
]);
