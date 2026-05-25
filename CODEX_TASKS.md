# Codex task backlog

Use this as the initial implementation plan. Each task should be a separate branch or PR when working in GitHub.

## Milestone 0 — repo hygiene

### Task 0.1: Validate the scaffold

Prompt for Codex:

```text
Read AGENTS.md, README.md, ARCHITECTURE.md, and CODEX_TASKS.md. Validate the monorepo scaffold. Fix obvious TypeScript, package, or config issues with minimal changes. Do not add new production dependencies. Run pnpm typecheck and pnpm test if dependencies are installed; otherwise explain what could not be run.
```

Acceptance criteria:

- `pnpm install` succeeds.
- `pnpm typecheck` succeeds.
- `pnpm test` succeeds.
- Package exports resolve.

## Milestone 1 — protocol

### Task 1.1: Complete protocol event model

Prompt for Codex:

```text
Implement the v0 streaming protocol in packages/protocol. Add event constructors, type guards, and validation tests. Ensure events are JSON-serializable and documented in docs/RFC-0001-protocol.md.
```

Acceptance criteria:

- Includes events for run lifecycle, message deltas, tool calls/results, widget rendering, state patches, and errors.
- All event types are discriminated by `type`.
- Invalid events are rejected by tests.

### Task 1.2: Add protocol transcript reducer

Prompt for Codex:

```text
Add a pure reducer that converts protocol events into a client transcript state. Cover streaming message deltas, completed messages, tool calls, widget render events, and errors.
```

Acceptance criteria:

- Reducer has no React dependency.
- Handles out-of-order or duplicate events safely.
- Unit tests cover realistic streaming sequences.

## Milestone 2 — server runtime

### Task 2.1: SSE runtime helper

Prompt for Codex:

```text
Build an SSE response helper in packages/server that serializes protocol events, handles abort signals, and exposes an async generator interface for adapters.
```

Acceptance criteria:

- Works with Web Fetch API `Response`.
- Emits valid `text/event-stream` responses.
- Includes tests for serialization and cancellation behavior where possible.

### Task 2.2: Agent adapter interface

Prompt for Codex:

```text
Create provider-neutral agent adapter interfaces. Include a mock adapter for the Next.js example. Do not implement real vendor API calls yet.
```

Acceptance criteria:

- Adapter consumes user input, session info, and optional state.
- Adapter returns async iterable protocol events.
- Example app can stream from mock adapter.

## Milestone 3 — React client

### Task 3.1: Runtime client hook

Prompt for Codex:

```text
Implement a React hook that posts user messages to an endpoint and consumes SSE protocol events. Use the protocol reducer. Add loading, error, retry, and abort support.
```

Acceptance criteria:

- Hook supports `sendMessage`, `stop`, and `reset`.
- Hook exposes transcript, run status, and errors.
- Tests cover successful stream, server error, malformed event, and abort.

### Task 3.2: Embeddable ChatWidget

Prompt for Codex:

```text
Implement a minimal accessible ChatWidget with message list, composer, send button, stop button, and empty state. Keep styles plain CSS variables for now.
```

Acceptance criteria:

- Keyboard accessible.
- Works in full-page and sidebar modes.
- No backend-specific logic inside the component.

## Milestone 4 — widgets

### Task 4.1: Safe widget registry

Prompt for Codex:

```text
Implement a widget registry in packages/widgets. Backend events can request registered widgets by name, but rendering must reject unknown names and invalid props.
```

Acceptance criteria:

- Unknown widgets render a safe fallback.
- Registry API is typed.
- React package can render widget events through the registry.

## Milestone 5 — examples and docs

### Task 5.1: Next.js demo

Prompt for Codex:

```text
Wire examples/nextjs to the packages using workspace imports. Add a mock streaming route that demonstrates message deltas, a tool call, and a widget render event.
```

Acceptance criteria:

- `pnpm --filter @open-chatkit/example-nextjs dev` runs.
- Demo shows streamed assistant response.
- Demo shows one registered widget.

### Task 5.2: Public README polish

Prompt for Codex:

```text
Update README with install instructions, architecture diagram, API examples, security model, and roadmap. Keep it concise and accurate.
```

Acceptance criteria:

- New contributors can run the project from scratch.
- README explains why backend-provided arbitrary HTML is disallowed.
