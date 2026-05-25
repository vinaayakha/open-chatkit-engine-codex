import type { TranscriptState } from "@open-chatkit/protocol";

export type ChatInputMessage = {
  readonly id?: string;
  readonly role: "user" | "assistant" | "system";
  readonly content: string;
};

export type ChatEngineClientOptions = {
  readonly endpoint: string;
  readonly headers?: HeadersInit;
};

export type SendMessageOptions = {
  readonly content: string;
};

export type ChatEngineContextValue = TranscriptState & {
  readonly sendMessage: (options: SendMessageOptions) => Promise<void>;
  readonly stop: () => void;
  readonly reset: () => void;
};

export type ChatRequestBody = {
  readonly messages: readonly ChatInputMessage[];
};
