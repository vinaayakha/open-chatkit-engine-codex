export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export type JsonObject = { readonly [key: string]: JsonValue };

export type ChatRole = "user" | "assistant" | "system" | "tool";

export type BaseEvent = {
  readonly type: string;
  readonly runId?: string;
  readonly timestamp?: string;
};

export type RunStartedEvent = BaseEvent & {
  readonly type: "run.started";
  readonly runId: string;
};

export type MessageStartedEvent = BaseEvent & {
  readonly type: "message.started";
  readonly messageId: string;
  readonly role: ChatRole;
};

export type MessageDeltaEvent = BaseEvent & {
  readonly type: "message.delta";
  readonly messageId: string;
  readonly delta: string;
};

export type MessageCompletedEvent = BaseEvent & {
  readonly type: "message.completed";
  readonly messageId: string;
};

export type ToolCallEvent = BaseEvent & {
  readonly type: "tool.call";
  readonly toolCallId: string;
  readonly name: string;
  readonly args: JsonValue;
};

export type ToolResultEvent = BaseEvent & {
  readonly type: "tool.result";
  readonly toolCallId: string;
  readonly result: JsonValue;
  readonly status?: "ok" | "error";
};

export type WidgetRenderEvent = BaseEvent & {
  readonly type: "widget.render";
  readonly widgetId: string;
  readonly component: string;
  readonly props: JsonObject;
};

export type StatePatchEvent = BaseEvent & {
  readonly type: "state.patch";
  readonly patch: JsonValue;
};

export type RunFinishedEvent = BaseEvent & {
  readonly type: "run.finished";
  readonly runId: string;
};

export type ErrorEvent = BaseEvent & {
  readonly type: "error";
  readonly message: string;
  readonly code?: string;
  readonly recoverable?: boolean;
};

export type ChatEvent =
  | RunStartedEvent
  | MessageStartedEvent
  | MessageDeltaEvent
  | MessageCompletedEvent
  | ToolCallEvent
  | ToolResultEvent
  | WidgetRenderEvent
  | StatePatchEvent
  | RunFinishedEvent
  | ErrorEvent;

const eventTypes = new Set<ChatEvent["type"]>([
  "run.started",
  "message.started",
  "message.delta",
  "message.completed",
  "tool.call",
  "tool.result",
  "widget.render",
  "state.patch",
  "run.finished",
  "error",
]);

export function isJsonObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isChatEvent(value: unknown): value is ChatEvent {
  if (!isJsonObject(value) || typeof value.type !== "string" || !eventTypes.has(value.type as ChatEvent["type"])) {
    return false;
  }

  switch (value.type) {
    case "run.started":
    case "run.finished":
      return typeof value.runId === "string";
    case "message.started":
      return typeof value.messageId === "string" && isChatRole(value.role);
    case "message.delta":
      return typeof value.messageId === "string" && typeof value.delta === "string";
    case "message.completed":
      return typeof value.messageId === "string";
    case "tool.call":
      return typeof value.toolCallId === "string" && typeof value.name === "string" && "args" in value;
    case "tool.result":
      return typeof value.toolCallId === "string" && "result" in value;
    case "widget.render":
      return typeof value.widgetId === "string" && typeof value.component === "string" && isJsonObject(value.props);
    case "state.patch":
      return "patch" in value;
    case "error":
      return typeof value.message === "string";
    default:
      return false;
  }
}

export function assertChatEvent(value: unknown): ChatEvent {
  if (!isChatEvent(value)) {
    throw new Error("Invalid chat protocol event");
  }
  return value;
}

function isChatRole(value: unknown): value is ChatRole {
  return value === "user" || value === "assistant" || value === "system" || value === "tool";
}
