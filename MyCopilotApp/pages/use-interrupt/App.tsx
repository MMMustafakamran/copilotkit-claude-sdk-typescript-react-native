import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { MeetingChat } from "./src/MeetingChat";

const runtimeUrl = "http://10.0.2.2:8352/api/use-interrupt/copilotkit"; // CHANGED: page runtime (runtime/pages-server.ts) serving this page's Claude agent, emulator host 10.0.2.2 (doc: localhost:8200)

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <MeetingChat />
    </CopilotKitProvider>
  );
}
