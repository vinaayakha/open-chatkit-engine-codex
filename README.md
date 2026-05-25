# Open ChatKit Engine

An open-source, provider-neutral UI engine for building ChatKit-like agent experiences.

This repository is intentionally prepared for Codex-driven development. Start with `AGENTS.md`, then work through `CODEX_TASKS.md` in order.

## What this is

Open ChatKit Engine is a TypeScript monorepo that separates the chat/agent UI into five layers:

1. `@open-chatkit/protocol` — typed streaming events and validation helpers.
2. `@open-chatkit/server` — HTTP/SSE runtime primitives and agent adapter contracts.
3. `@open-chatkit/react` — embeddable React UI components and hooks.
4. `@open-chatkit/widgets` — safe registry for generative UI widgets.
5. `examples/nextjs` — reference app showing the engine in a Next.js project.

## Goals

- OSS ChatKit-like developer experience.
- Provider-neutral adapters for OpenAI-compatible APIs, local models, and custom agent runtimes.
- First-class streaming over SSE, with WebSocket support later.
- Strongly typed UI events and widget schemas.
- Safe rendering: backend can request widgets only from a client-approved registry.
- Easy theming with CSS variables and Tailwind/shadcn-compatible classes.

## Non-goals for v0

- Hosted conversation storage.
- Multi-tenant admin dashboard.
- Arbitrary remote-code widget execution.
- Browser automation or agent computer-use features.

## Quick start

```bash
corepack enable
pnpm install
pnpm dev
```

Run checks:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Repository layout

```text
.
├── AGENTS.md                 # Codex project instructions
├── CODEX_TASKS.md            # Ordered task backlog for Codex sessions
├── PRODUCT_BRIEF.md          # Product and market positioning
├── ARCHITECTURE.md           # Technical design
├── docs/
│   ├── RFC-0001-protocol.md
│   └── ROADMAP.md
├── packages/
│   ├── protocol/
│   ├── server/
│   ├── react/
│   └── widgets/
└── examples/
    └── nextjs/
```

## Example API

```tsx
import { ChatEngineProvider, ChatWidget } from "@open-chatkit/react";

export default function App() {
  return (
    <ChatEngineProvider endpoint="/api/chat">
      <ChatWidget mode="sidebar" />
    </ChatEngineProvider>
  );
}
```

## License

MIT. See `LICENSE`.
