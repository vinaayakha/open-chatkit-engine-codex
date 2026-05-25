# Contributing

Thanks for helping build Open ChatKit Engine.

## Development

```bash
corepack enable
pnpm install
pnpm typecheck
pnpm test
```

## Pull requests

- Keep PRs small and focused.
- Include tests for runtime behavior.
- Update docs for API changes.
- Explain new dependencies.
- Do not introduce provider lock-in into core packages.

## Security-sensitive areas

Widget rendering, state patches, and transport parsing require careful review. Never merge code that renders backend-provided HTML or JavaScript.
