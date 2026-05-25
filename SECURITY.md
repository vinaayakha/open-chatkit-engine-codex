# Security policy

## Reporting vulnerabilities

Please report security issues privately to the maintainers before public disclosure.

## Security model

Open ChatKit Engine treats backend responses as untrusted data. The client may render text and registered widgets only. Unknown widgets and invalid props must fail closed.

## Disallowed patterns

- `dangerouslySetInnerHTML` for backend content.
- Evaluating backend-provided JavaScript.
- Loading remote component code from chat events.
- Injecting arbitrary CSS from backend events.
