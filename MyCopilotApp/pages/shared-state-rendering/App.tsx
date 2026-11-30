import { useRef } from "react";
import { Button } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { CopilotModal, type CopilotModalRef } from "@copilotkit/react-native/components";
import { TaskBoard } from "./src/TaskBoard";

const runtimeUrl = "http://10.0.2.2:8352/api/shared-state-rendering/copilotkit"; // CHANGED: page runtime (runtime/pages-server.ts) serving this page's Claude agent, emulator host 10.0.2.2 (doc: localhost:8200)

export default function App() {
  const chatRef = useRef<CopilotModalRef>(null);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CopilotKitProvider runtimeUrl={runtimeUrl}>
        {/* Your app UI, driven by agent.state */}
        <TaskBoard />
        <Button title="Ask the assistant" onPress={() => chatRef.current?.open()} />
        {/* The chat is another consumer of the same agent */}
        <CopilotModal ref={chatRef} agentName="default" />
      </CopilotKitProvider>
    </GestureHandlerRootView>
  );
}
