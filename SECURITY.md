# Security Policy

## Client-Side Hardening
- **Strict Content Security Policy (CSP):** Delivered via `index.html` meta and `public/_headers` / `vercel.json` HTTP response headers (`script-src 'self'`, `object-src 'none'`, `base-uri 'self'`).
- **Self-Hosted Typography:** Variable fonts (`@fontsource-variable/*`) are bundled locally with zero third-party font CDN requests.
- **Runtime Schema Validation:** Live GitHub API payloads are validated through strict **Zod v4** schemas (`src/services/github.ts`), and every external URL is filtered through `sanitizeExternalUrl` / `sanitizeContactHref` (`src/utils/security.ts`) to block `javascript:` or `data:` URI injection.
- **Zero Secrets in Source:** This is a 100% static client application; no API tokens, private keys, or personal home street addresses exist in source control.
- **Dependency Hygiene:** `npm audit --audit-level=high` runs on every push to `develop` inside `.github/workflows/deploy.yml`.

## Reporting a Vulnerability
If you spot a security issue, please email **shubhamraghawant@gmail.com** directly rather than opening a public exploit report.
