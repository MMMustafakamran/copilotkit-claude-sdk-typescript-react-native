// HARNESS: the Agent Config page shows no React Native code at all (no App / provider / chat / config UI).
// Built on the quickstart's App.tsx + ChatScreen, plus the tester's AgentConfigPanel.
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { View } from "react-native";
import { ChatScreen } from "../quickstart/src/ChatScreen"; // HARNESS: the quickstart page's chat
import { AgentConfigPanel } from "./src/AgentConfigPanel"; // HARNESS: not on the page

const runtimeUrl = "http://10.0.2.2:8352/api/agent-config/copilotkit"; // CHANGED: page runtime (runtime/pages-server.ts) serving this page's Claude agent, emulator host 10.0.2.2 (doc: localhost:8200)

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1 }}>
        <AgentConfigPanel />
        <ChatScreen />
      </View>
    </CopilotKitProvider>
  );
}
