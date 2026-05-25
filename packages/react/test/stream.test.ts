import { describe, expect, it } from "vitest";
import { readChatEventStream } from "../src";

describe("readChatEventStream", () => {
  it("parses SSE chat events", async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('event: chat-event\ndata: {"type":"run.started","runId":"run_1"}\n\n'));
        controller.close();
      },
    });

    const response = new Response(body, { status: 200 });
    const events = [];
    for await (const event of readChatEventStream(response)) {
      events.push(event);
    }

    expect(events).toEqual([{ type: "run.started", runId: "run_1" }]);
  });
});
