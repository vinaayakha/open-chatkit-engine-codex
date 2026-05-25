import { describe, expect, it } from "vitest";
import { encodeSseEvent } from "../src";

describe("SSE encoding", () => {
  it("encodes chat events", () => {
    const encoded = encodeSseEvent({ type: "run.started", runId: "run_1" });
    expect(encoded).toContain("event: chat-event");
    expect(encoded).toContain('"type":"run.started"');
  });
});
