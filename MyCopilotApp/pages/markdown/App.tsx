// ADDED: this page gives no App.tsx; it renders the chat that uses AssistantBubble.
// Provider set up as in the quickstart (CopilotKitProvider from /headless, runtimeUrl).
import { View } from "react-native";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { ChatScreen } from "./src/ChatScreen";

const runtimeUrl = "http://10.0.2.2:8351/api/copilotkit"; // CHANGED: the quickstart's runtime (server.ts, harness port 8351), emulator host 10.0.2.2 (doc: localhost:8200)

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1, paddingTop: 32 }}>
        <ChatScreen />
      </View>
    </CopilotKitProvider>
  );
}
