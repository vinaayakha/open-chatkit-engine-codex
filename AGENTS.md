# Codex instructions for Open ChatKit Engine

## Working agreement

You are working in a TypeScript monorepo for an OSS ChatKit-style UI engine. Prefer small, reviewable changes. Do not introduce hosted-service lock-in. Keep the protocol and UI decoupled.

## Product direction

Build a provider-neutral agent UI engine with:

- Typed streaming events.
- Embeddable React components.
- A safe widget registry.
- Server-side adapter contracts.
- SSE-first transport.
- Theming through CSS variables.

Prioritize developer experience, type safety, testability, accessibility, and minimal runtime dependencies.

## Repository layout

- `packages/protocol`: canonical event types, validators, JSON-serializable payloads.
- `packages/server`: transport helpers, adapter interfaces, example SSE handlers.
- `packages/react`: React provider, hooks, chat widget components, runtime client.
- `packages/widgets`: widget schema, registry, safe rendering primitives.
- `examples/nextjs`: reference integration app.
- `docs`: RFCs, roadmap, implementation notes.

## Commands

Use pnpm.

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Package-level commands:

```bash
pnpm --filter @open-chatkit/protocol test
pnpm --filter @open-chatkit/react typecheck
pnpm --filter @open-chatkit/server build
```

## Engineering conventions

- TypeScript strict mode everywhere.
- ESM packages only.
- Public API must be exported from `src/index.ts`.
- No default exports in packages, except React demo pages where framework conventions require them.
- Prefer discriminated unions for protocol events.
- Keep event payloads JSON-serializable.
- Keep React components accessible: labels, roles, keyboard behavior, and focus management.
- Do not use `any`; use `unknown`, generics, or explicit types.
- Do not add production dependencies without explaining why in the PR summary.
- Never render backend-provided arbitrary HTML or code.

## Testing expectations

For every meaningful change:

1. Add or update unit tests near the changed package.
2. Run `pnpm lint`, `pnpm typecheck`, and relevant package tests.
3. For UI changes, verify the Next.js example still runs.

## Done definition

A task is done only when:

- Public types are exported.
- Runtime behavior has tests.
- Docs or examples are updated when APIs change.
- Error states are handled.
- No package couples the protocol to a specific model provider.

## First tasks for Codex

Start from `CODEX_TASKS.md`. Implement tasks in order unless the user instructs otherwise.
