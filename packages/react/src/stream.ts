import { assertChatEvent, type ChatEvent } from "@open-chatkit/protocol";

export async function* readChatEventStream(response: Response): AsyncIterable<ChatEvent> {
  if (!response.ok) {
    throw new Error(`Chat endpoint failed with ${response.status}`);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("Chat endpoint returned an empty body");
  }

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    buffer += decoder.decode(value, { stream: true });
    const chunks = buffer.split("\n\n");
    buffer = chunks.pop() ?? "";

    for (const chunk of chunks) {
      const dataLine = chunk.split("\n").find((line) => line.startsWith("data: "));
      if (!dataLine) {
        continue;
      }
      yield assertChatEvent(JSON.parse(dataLine.slice(6)));
    }
  }
}
