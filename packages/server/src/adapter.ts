import type { ChatEvent, JsonObject } from "@open-chatkit/protocol";

export type ChatInputMessage = {
  readonly id?: string;
  readonly role: "user" | "assistant" | "system";
  readonly content: string;
};

export type ChatRequestContext = {
  readonly sessionId?: string;
  readonly userId?: string;
  readonly metadata?: JsonObject;
  readonly signal?: AbortSignal;
};

export type ChatAdapterRequest = {
  readonly messages: readonly ChatInputMessage[];
  readonly state?: JsonObject;
  readonly context?: ChatRequestContext;
};

export type ChatAdapter = {
  readonly name: string;
  run(request: ChatAdapterRequest): AsyncIterable<ChatEvent>;
};

export function createMockAdapter(): ChatAdapter {
  return {
    name: "mock",
    async *run() {
      const runId = `run_${crypto.randomUUID()}`;
      const messageId = `msg_${crypto.randomUUID()}`;
      yield { type: "run.started", runId };
      yield { type: "message.started", runId, messageId, role: "assistant" };
      for (const delta of ["This ", "is ", "a ", "mock ", "streamed ", "response."]) {
        yield { type: "message.delta", runId, messageId, delta };
        await sleep(30);
      }
      yield {
        type: "widget.render",
        runId,
        widgetId: `widget_${crypto.randomUUID()}`,
        component: "StatusCard",
        props: { title: "Mock adapter", status: "healthy" },
      };
      yield { type: "message.completed", runId, messageId };
      yield { type: "run.finished", runId };
    },
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
