import { describe, expect, it } from "vitest";
import { assertChatEvent, isChatEvent, initialTranscriptState, reduceChatEvent } from "../src";

const runId = "run_1";

describe("protocol events", () => {
  it("accepts valid message delta events", () => {
    expect(isChatEvent({ type: "message.delta", messageId: "msg_1", delta: "hi" })).toBe(true);
  });

  it("rejects invalid events", () => {
    expect(isChatEvent({ type: "message.delta", messageId: "msg_1" })).toBe(false);
    expect(() => assertChatEvent({ type: "unknown" })).toThrow("Invalid chat protocol event");
  });

  it("reduces a streaming transcript", () => {
    const state = [
      { type: "run.started", runId },
      { type: "message.started", messageId: "msg_1", role: "assistant" },
      { type: "message.delta", messageId: "msg_1", delta: "Hel" },
      { type: "message.delta", messageId: "msg_1", delta: "lo" },
      { type: "message.completed", messageId: "msg_1" },
      { type: "run.finished", runId },
    ].map(assertChatEvent).reduce(reduceChatEvent, initialTranscriptState);

    expect(state.status).toBe("finished");
    expect(state.messages[0]?.content).toBe("Hello");
    expect(state.messages[0]?.status).toBe("completed");
  });
});
