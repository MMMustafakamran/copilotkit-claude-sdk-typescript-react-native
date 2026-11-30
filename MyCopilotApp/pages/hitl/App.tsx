// HARNESS: the page shows src/MeetingApproval.tsx only and says "Call useMeetingApproval() in a
// component under CopilotKitProvider" and that the rendered CopilotChat from /components draws the
// card. This root (provider + a component calling the hook + CopilotChat) is the tester's fill-in.
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { CopilotChat } from "@copilotkit/react-native/components";
import { useMeetingApproval } from "./src/MeetingApproval";

const runtimeUrl = "http://10.0.2.2:8352/api/hitl/copilotkit"; // CHANGED: page runtime (runtime/pages-server.ts) serving this page's Claude agent, emulator host 10.0.2.2 (doc: localhost:8200)

// HARNESS: component under the provider that calls the doc's hook.
function MeetingScreen() {
  useMeetingApproval();
  return <CopilotChat />;
}

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <MeetingScreen />
    </CopilotKitProvider>
  );
}
