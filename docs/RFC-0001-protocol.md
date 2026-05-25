# RFC 0001 — v0 streaming protocol

## Status

Draft.

## Objective

Define a minimal JSON event protocol for agent UI streaming.

## Transport

v0 uses Server-Sent Events. Each SSE message contains one JSON event.

```text
event: chat-event
data: {"type":"message.delta","messageId":"msg_1","delta":"Hello"}
```

## Event envelope

Every event has:

- `type`: discriminant string.
- `runId`: optional run identifier when applicable.
- `timestamp`: optional ISO timestamp.

## Event types

### `run.started`

Marks the start of an agent run.

### `message.started`

Creates a message placeholder.

### `message.delta`

Appends assistant text to a message.

### `message.completed`

Marks a message as complete.

### `tool.call`

Announces a tool invocation.

### `tool.result`

Publishes a tool result or status.

### `widget.render`

Requests rendering of a client-registered widget.

### `state.patch`

Sends a JSON patch-like state update.

### `run.finished`

Marks a run as finished.

### `error`

Reports an error that can be rendered safely.

## Compatibility rules

- Unknown event types should be ignored by default and exposed to debug tooling.
- Invalid known events should be rejected and surfaced as protocol errors.
- Widgets must be resolved only through a local registry.
