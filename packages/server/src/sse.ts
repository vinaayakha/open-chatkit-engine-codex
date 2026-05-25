import { assertChatEvent, type ChatEvent } from "@open-chatkit/protocol";

export type StreamEventsOptions = {
  readonly signal?: AbortSignal;
  readonly eventName?: string;
};

export function encodeSseEvent(event: ChatEvent, eventName = "chat-event"): string {
  return `event: ${eventName}\ndata: ${JSON.stringify(event)}\n\n`;
}

export function createChatEventStream(
  events: AsyncIterable<ChatEvent>,
  options: StreamEventsOptions = {},
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of events) {
          if (options.signal?.aborted) {
            break;
          }
          controller.enqueue(encoder.encode(encodeSseEvent(assertChatEvent(event), options.eventName)));
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown streaming error";
        controller.enqueue(encoder.encode(encodeSseEvent({ type: "error", message, recoverable: false }, options.eventName)));
      } finally {
        controller.close();
      }
    },
    cancel() {
      // Consumer closed the stream. Adapter cancellation should be wired through AbortSignal.
    },
  });
}

export function createChatSseResponse(events: AsyncIterable<ChatEvent>, options: StreamEventsOptions = {}): Response {
  return new Response(createChatEventStream(events, options), {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
