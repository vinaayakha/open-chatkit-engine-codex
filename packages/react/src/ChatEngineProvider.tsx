import { createContext, useCallback, useContext, useMemo, useRef, useState, type PropsWithChildren } from "react";
import {
  initialTranscriptState,
  reduceChatEvent,
  type TranscriptState,
} from "@open-chatkit/protocol";
import { readChatEventStream } from "./stream";
import type { ChatEngineContextValue, ChatEngineClientOptions } from "./types";

const ChatEngineContext = createContext<ChatEngineContextValue | null>(null);

export type ChatEngineProviderProps = PropsWithChildren<ChatEngineClientOptions>;

export function ChatEngineProvider({ endpoint, headers, children }: ChatEngineProviderProps) {
  const [state, setState] = useState<TranscriptState>(initialTranscriptState);
  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback<ChatEngineContextValue["sendMessage"]>(
    async ({ content }) => {
      abortRef.current?.abort();
      const abortController = new AbortController();
      abortRef.current = abortController;

      setState((current) => ({
        ...current,
        messages: [
          ...current.messages,
          { id: `local_${crypto.randomUUID()}`, role: "user", content, status: "completed" },
        ],
      }));

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...headers },
          body: JSON.stringify({ messages: [{ role: "user", content }] }),
          signal: abortController.signal,
        });

        for await (const event of readChatEventStream(response)) {
          setState((current) => reduceChatEvent(current, event));
        }
      } catch (error) {
        if (!abortController.signal.aborted) {
          const message = error instanceof Error ? error.message : "Unknown chat error";
          setState((current) => reduceChatEvent(current, { type: "error", message, recoverable: true }));
        }
      }
    },
    [endpoint, headers],
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setState(initialTranscriptState);
  }, []);

  const value = useMemo<ChatEngineContextValue>(() => ({ ...state, sendMessage, stop, reset }), [state, sendMessage, stop, reset]);

  return <ChatEngineContext.Provider value={value}>{children}</ChatEngineContext.Provider>;
}

export function useChatEngineContext(): ChatEngineContextValue {
  const value = useContext(ChatEngineContext);
  if (!value) {
    throw new Error("useChatEngineContext must be used within ChatEngineProvider");
  }
  return value;
}
