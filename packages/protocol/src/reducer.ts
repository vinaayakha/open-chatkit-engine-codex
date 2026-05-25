import type { ChatEvent, ChatRole, JsonObject, JsonValue } from "./events";

export type TranscriptMessage = {
  readonly id: string;
  readonly role: ChatRole;
  readonly content: string;
  readonly status: "streaming" | "completed";
};

export type ToolCallState = {
  readonly id: string;
  readonly name: string;
  readonly args: JsonValue;
  readonly result?: JsonValue;
  readonly status: "pending" | "ok" | "error";
};

export type WidgetState = {
  readonly id: string;
  readonly component: string;
  readonly props: JsonObject;
};

export type TranscriptState = {
  readonly runId?: string;
  readonly status: "idle" | "running" | "finished" | "error";
  readonly messages: readonly TranscriptMessage[];
  readonly tools: readonly ToolCallState[];
  readonly widgets: readonly WidgetState[];
  readonly statePatches: readonly JsonValue[];
  readonly errors: readonly string[];
};

export const initialTranscriptState: TranscriptState = {
  status: "idle",
  messages: [],
  tools: [],
  widgets: [],
  statePatches: [],
  errors: [],
};

export function reduceChatEvent(state: TranscriptState, event: ChatEvent): TranscriptState {
  switch (event.type) {
    case "run.started":
      return { ...state, runId: event.runId, status: "running", errors: [] };
    case "message.started":
      if (state.messages.some((message) => message.id === event.messageId)) {
        return state;
      }
      return {
        ...state,
        messages: [...state.messages, { id: event.messageId, role: event.role, content: "", status: "streaming" }],
      };
    case "message.delta":
      return {
        ...state,
        messages: state.messages.map((message) =>
          message.id === event.messageId ? { ...message, content: message.content + event.delta } : message,
        ),
      };
    case "message.completed":
      return {
        ...state,
        messages: state.messages.map((message) =>
          message.id === event.messageId ? { ...message, status: "completed" } : message,
        ),
      };
    case "tool.call":
      if (state.tools.some((tool) => tool.id === event.toolCallId)) {
        return state;
      }
      return {
        ...state,
        tools: [...state.tools, { id: event.toolCallId, name: event.name, args: event.args, status: "pending" }],
      };
    case "tool.result":
      return {
        ...state,
        tools: state.tools.map((tool) =>
          tool.id === event.toolCallId
            ? { ...tool, result: event.result, status: event.status ?? "ok" }
            : tool,
        ),
      };
    case "widget.render":
      return {
        ...state,
        widgets: [...state.widgets, { id: event.widgetId, component: event.component, props: event.props }],
      };
    case "state.patch":
      return { ...state, statePatches: [...state.statePatches, event.patch] };
    case "run.finished":
      return { ...state, runId: event.runId, status: "finished" };
    case "error":
      return { ...state, status: "error", errors: [...state.errors, event.message] };
    default:
      return state;
  }
}
