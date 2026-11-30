#!/usr/bin/env bash
# CHANGED: starts the Claude Agent SDK (TypeScript) + React Native harness on its harness ports (never 3000/8000).
#   8350 Metro (doc: npx react-native start, default 8081); the app reaches it at 10.0.2.2:8350
#   8351 the quickstart's Copilot Runtime (MyCopilotApp/server.ts, doc port 8200, its own PORT override)
#   8352 page runtimes (MyCopilotApp/runtime/pages-server.ts), one per guide page with a Claude agent
#   8353 Claude Agent SDK agent server (agent/src/rn-server.ts), every guide page's agent (AGENT_PORT)
#   8359 device mirror: started by the recorder itself (npm run record / npm run mirror), not here
# Usage: bash start-all.sh            servers + emulator (AVD $AVD, default qa_pixel) + install the app
#        NO_EMU=1 bash start-all.sh   servers only (CI: the workflow boots the emulator)
# Keys: agent/.env (ANTHROPIC_API_KEY, CLAUDE_MODEL) and MyCopilotApp/.env (OPENAI_API_KEY), written from
# 4-private/.env or by ci/write-env.sh.
cd "$(dirname "$0")"
mkdir -p logs
APP=MyCopilotApp
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
ADB="$SDK/platform-tools/adb"

if [ -z "${NO_EMU:-}" ] && ! "$ADB" devices | grep -q "emulator-"; then
  "$SDK/emulator/emulator" -avd "${AVD:-qa_pixel}" -no-window -no-audio -no-boot-anim -no-snapshot-save > logs/emulator.log 2>&1 &
fi

(cd agent && AGENT_PORT=8353 npx tsx src/rn-server.ts > ../logs/agents-8353.log 2>&1) &
# Doc: export OPENAI_API_KEY=sk-... ; npx tsx server.ts
(cd "$APP" && set -a && . ./.env && set +a && PORT=8351 npx tsx server.ts > ../logs/runtime-8351.log 2>&1) &
(cd "$APP" && PORT=8352 npx tsx runtime/pages-server.ts > ../logs/runtime-8352.log 2>&1) &
(cd "$APP" && npx react-native start --port 8350 > ../logs/metro-8350.log 2>&1) &

if [ -z "${NO_EMU:-}" ]; then
  "$ADB" wait-for-device
  until [ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = "1" ]; do sleep 3; done
  for s in window_animation_scale transition_animation_scale animator_duration_scale; do "$ADB" shell settings put global $s 0; done
  APK="$APP/android/app/build/outputs/apk/debug/app-debug.apk"
  if [ -f "$APK" ]; then
    until "$ADB" install -r "$APK" 2>&1 | grep -q Success; do sleep 10; done
  else
    echo "no APK yet: bash tools/build-apk.sh"
  fi
  # The APK's dev server host = Metro on the host machine.
  "$ADB" shell "run-as com.mycopilotapp sh -c 'mkdir -p shared_prefs && echo \"<?xml version=\\\"1.0\\\" encoding=\\\"utf-8\\\" standalone=\\\"yes\\\" ?><map><string name=\\\"debug_http_host\\\">10.0.2.2:8350</string></map>\" > shared_prefs/com.mycopilotapp_preferences.xml'"
  "$ADB" reverse tcp:8350 tcp:8350 || true
  echo "app ready; open a page: adb shell am start -a android.intent.action.VIEW -d copilotqa://page/<id> com.mycopilotapp"
fi
wait
