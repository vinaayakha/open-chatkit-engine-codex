# Architecture

## Design principles

1. Protocol and UI are separate.
2. Backend events are data, not executable code.
3. The client decides which widgets are renderable.
4. Transport is pluggable; SSE is the first implementation.
5. Provider adapters live at the server edge, never in UI packages.

## Layers

```text
Agent Runtime / LLM Provider
          │
          ▼
@open-chatkit/server
  Adapter -> AsyncIterable<ChatEvent>
          │
          ▼
Transport: SSE v0, WebSocket later
          │
          ▼
@open-chatkit/protocol
  validation + reducer
          │
          ▼
@open-chatkit/react
  provider + hooks + components
          │
          ▼
@open-chatkit/widgets
  registry + safe rendering
```

## Event flow

1. User submits a message in `ChatWidget`.
2. React runtime posts to `/api/chat` with messages, state, session, and metadata.
3. Server adapter starts a run and yields protocol events.
4. SSE helper serializes each event.
5. React client parses events and feeds the protocol reducer.
6. UI renders transcript, tool states, errors, and widget requests.

## Security model

Backend may send:

- Text deltas.
- Structured JSON props for approved widgets.
- State patches.
- Tool status metadata.

Backend may not send:

- Arbitrary HTML.
- JavaScript code.
- Component source code.
- CSS that escapes the theme/token sandbox.

## Package responsibilities

### `@open-chatkit/protocol`

- Event type definitions.
- Runtime validation helpers.
- Transcript reducer.
- Serialization tests.

### `@open-chatkit/server`

- Adapter interface.
- SSE response helper.
- Mock adapter for demos.
- Future: vendor adapter packages.

### `@open-chatkit/react`

- `ChatEngineProvider`.
- `useChatEngine`.
- `ChatWidget`.
- Transport client.
- Widget slot integration.

### `@open-chatkit/widgets`

- Widget registry.
- Widget schema helpers.
- Safe fallback rendering.

## Future extensions

- Web Components wrapper.
- React Native client.
- Persistent thread store adapters.
- OpenTelemetry hooks.
- CLI project generator.
