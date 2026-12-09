# Portfolio hardening verification

Base: `0e40d2f552f25354b3814bd7ac345f9fd19811c8`. Audit date: 2026-12-09.
Work is isolated on `hardening/portfolio-production-audit`; no deployment or emails authorized.

## Baseline

- Clean `npm ci --ignore-scripts`: 471 installed packages; npm audit: 10 findings (1 critical, 9 moderate).
- ESLint: 19 errors, 2 warnings. TypeScript: passes.
- Production build without secrets: fails because Resend is constructed at module scope.
- Build with an inert placeholder key: succeeds; all five pages static, contact API dynamic. The placeholder is not a working credential; no email requests made.
- Sharp override pins 0.35.5 while installed Next.js requests `^0.35.6`.
- Contact has duplicate server entry points, incomplete server validation, no rate limit, and raw HTML interpolation in the API.
- No CSP/security headers, sitemap, robots metadata, canonical URLs, CI, or dependency update automation.

## Decision references

Official documentation inspected during implementation:

- https://nextjs.org/docs/app/guides/content-security-policy — nonces require dynamic rendering; static-compatible CSP allows inline framework scripts. Avoid experimental SRI and a custom build-hash pipeline.
- https://nextjs.org/docs/app/getting-started/fonts — next/font self-hosts fonts and removes browser requests to Google.
- https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting-sdk — native distributed per-region limits, SDK request handling and timeouts.
- https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting — fixed windows available on all plans; Hobby has one rate-limit rule, with a maximum 10-minute window. Account activation and pricing review are manual.

Verification and deployment steps are recorded below as the work completes.
