// HARNESS: the State Streaming page shows only DocumentView and no App / provider / chat.
// Built on the quickstart's App.tsx + ChatScreen (same provider, same "default" agent).
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { View } from "react-native";
import { ChatScreen } from "../quickstart/src/ChatScreen"; // HARNESS: the quickstart page's chat, the page shows none
import { DocumentView } from "./src/DocumentView";

const runtimeUrl = "http://10.0.2.2:8352/api/state-streaming/copilotkit"; // CHANGED: page runtime (runtime/pages-server.ts) serving this page's Claude agent, emulator host 10.0.2.2 (doc: localhost:8200)

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1 }}>
        <DocumentView />
        <ChatScreen />
      </View>
    </CopilotKitProvider>
  );
}
