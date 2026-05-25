import { useId, useState, type FormEvent } from "react";
import { useChatEngineContext } from "./ChatEngineProvider";

export type ChatWidgetProps = {
  readonly mode?: "full-page" | "sidebar" | "floating";
  readonly title?: string;
};

export function ChatWidget({ mode = "sidebar", title = "Assistant" }: ChatWidgetProps) {
  const composerId = useId();
  const [draft, setDraft] = useState("");
  const chat = useChatEngineContext();
  const isRunning = chat.status === "running";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || isRunning) {
      return;
    }
    setDraft("");
    await chat.sendMessage({ content });
  }

  return (
    <section className={`ock-chat ock-chat--${mode}`} aria-label={title}>
      <header className="ock-chat__header">
        <h2>{title}</h2>
        <button type="button" onClick={chat.reset} className="ock-chat__ghost-button">
          Reset
        </button>
      </header>

      <div className="ock-chat__messages" role="log" aria-live="polite">
        {chat.messages.length === 0 ? (
          <p className="ock-chat__empty">Ask something to start the conversation.</p>
        ) : (
          chat.messages.map((message) => (
            <article key={message.id} className={`ock-message ock-message--${message.role}`}>
              <span className="ock-message__role">{message.role}</span>
              <p>{message.content}</p>
            </article>
          ))
        )}
      </div>

      {chat.errors.map((error) => (
        <div key={error} role="alert" className="ock-chat__error">
          {error}
        </div>
      ))}

      <form className="ock-chat__composer" onSubmit={onSubmit}>
        <label htmlFor={composerId} className="ock-chat__sr-only">
          Message
        </label>
        <textarea
          id={composerId}
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
          placeholder="Type your message..."
          rows={3}
        />
        <div className="ock-chat__actions">
          {isRunning ? (
            <button type="button" onClick={chat.stop}>
              Stop
            </button>
          ) : (
            <button type="submit" disabled={!draft.trim()}>
              Send
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
