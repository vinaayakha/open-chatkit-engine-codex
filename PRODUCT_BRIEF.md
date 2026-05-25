# Product brief

## Name

Open ChatKit Engine

## One-liner

An open-source UI engine for building provider-neutral, agent-native chat experiences with streaming, actions, widgets, and theming.

## Problem

Teams want ChatKit-like UX but need:

- Open-source control.
- Self-hosted runtime options.
- Provider-neutral backends.
- Custom UI and brand control.
- Safe generative UI without arbitrary remote code execution.

## Target users

- Product teams adding an AI assistant to an existing app.
- AI startups building agentic products.
- Internal platform teams standardizing chat and agent UX.
- OSS maintainers building model/provider-neutral tooling.

## Primary use cases

1. In-app support assistant.
2. Data analyst copilot with cards/tables/forms.
3. Workflow approval assistant.
4. Developer tooling assistant.
5. Internal operations copilot.

## Differentiation

- Protocol-first design.
- Safe widget registry.
- React-first, but not React-locked at the protocol layer.
- Self-hostable and adapter-based.
- Small composable packages instead of a large app framework.

## v0 success criteria

- A developer can install the React package and stream from their own endpoint.
- The protocol package is stable enough for adapters.
- The Next.js example demonstrates message streaming and widgets.
- The project has clear Codex instructions and a maintainable task backlog.
