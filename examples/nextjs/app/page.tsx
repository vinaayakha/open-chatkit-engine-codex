"use client";

import { ChatEngineProvider, ChatWidget } from "@open-chatkit/react";

export default function Page() {
  return (
    <main style={{ minHeight: "100dvh", display: "grid", placeItems: "center", background: "#f8fafc", padding: 24 }}>
      <ChatEngineProvider endpoint="/api/chat">
        <ChatWidget mode="sidebar" title="Open ChatKit Demo" />
      </ChatEngineProvider>
    </main>
  );
}
