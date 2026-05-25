import { createChatSseResponse, createMockAdapter } from "@open-chatkit/server";

const adapter = createMockAdapter();

export async function POST(request: Request) {
  const body = (await request.json()) as { messages?: unknown };
  const messages = Array.isArray(body.messages) ? body.messages : [];

  return createChatSseResponse(
    adapter.run({
      messages: messages.map((message) => ({
        role: "user",
        content: typeof message === "object" && message !== null && "content" in message ? String(message.content) : "",
      })),
      context: { signal: request.signal },
    }),
    { signal: request.signal },
  );
}
