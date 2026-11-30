// HARNESS: the Shared State page shows NotesCard and two snippets but no App / provider / chat.
// Built on the quickstart's App.tsx + ChatScreen (same provider, same "default" agent).
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { View } from "react-native";
import { ChatScreen } from "../quickstart/src/ChatScreen"; // HARNESS: the quickstart page's chat, the page shows none
import { NotesCard } from "./src/NotesCard";
import { LanguageButton } from "./src/LanguageButton";

const runtimeUrl = "http://10.0.2.2:8352/api/shared-state/copilotkit"; // CHANGED: page runtime (runtime/pages-server.ts) serving this page's Claude agent, emulator host 10.0.2.2 (doc: localhost:8200)

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1 }}>
        <NotesCard />
        <LanguageButton />
        <ChatScreen />
      </View>
    </CopilotKitProvider>
  );
}
