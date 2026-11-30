# Claude Agent SDK (TypeScript) + React Native: CopilotKit docs QA harness

QA harness for https://docs.copilotkit.ai/react-native/claude-sdk-typescript. Every reachable doc page is a screen in a real React Native app (Android), with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:` or `ADDED:` (`HARNESS` means the same as `CHANGED:`).

## Layout

```
MyCopilotApp/   the app from the quickstart's `npx @react-native-community/cli init MyCopilotApp`
  index.js, server.ts         the quickstart, verbatim (server.ts = the quickstart's Copilot Runtime, 8351)
  App.tsx, pages/index.ts     harness router: copilotqa://page/<id> opens pages/<id>/App.tsx
  pages/<id>/                 one folder per doc page (its App.tsx and src/ files)
  runtime/pages-server.ts     page runtimes (8352): each guide page's Claude agent (HttpAgent) as `default`;
                              pages with no agent of their own (chat pages) use the quickstart's 8351
agent/          Claude Agent SDK (TypeScript) agents from the guide pages (src/pages/<id>.ts), served by
                src/rn-server.ts (8353); src/agent-server.ts is the web TypeScript quickstart's agent
                (verbatim except its `CHANGED:` model line; not started: no React Native page uses it)
autorecorder/   clip recorder: doc + code in Chromium, demo on the emulator (actions/android.actions.ts)
tools/          probe-android.mts + probe-prompts.json (Android probe), build-apk.sh, ci/*.sh
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. Keys: `agent/.env` with `ANTHROPIC_API_KEY=...` and `MyCopilotApp/.env` with `OPENAI_API_KEY=...` (see `.env.example`). The Claude Agent SDK runs only on Anthropic models: without `ANTHROPIC_API_KEY` the servers start, and every guide page's agent fails on its first model call.
2. `cd MyCopilotApp && npm install`, `cd agent && npm install`, `cd autorecorder && npm install`.
3. Start an Android emulator (x86_64), then `bash tools/build-apk.sh` (builds and installs the debug APK).
4. `bash start-all.sh` (Metro 8350, runtimes 8351/8352, agents 8353; it boots the emulator and installs the APK unless `NO_EMU=1`).
5. Open a page: `adb shell am start -a android.intent.action.VIEW -d copilotqa://page/<id> com.mycopilotapp`.
6. Probe a page: `cd autorecorder && npm run probe -- <id>`. Film a ✅ page: `npm run record -- --pages=<id>` (starts the device mirror on 8359).
