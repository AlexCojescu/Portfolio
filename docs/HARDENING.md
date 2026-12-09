# Portfolio hardening verification

Base: `0e40d2f552f25354b3814bd7ac345f9fd19811c8`. Audit date: 2026-12-09.
Work is isolated on `hardening/portfolio-production-audit`; no merge, push, deployment, or emails authorized.

## Baseline

- Clean `npm ci --ignore-scripts`: 471 installed packages; `npm audit`: 10 findings (1 critical, 9 moderate).
- ESLint: 19 errors, 2 warnings. TypeScript: passes.
- Production build without secrets: fails because Resend is constructed at module scope.
- Build with an inert placeholder key: succeeds; all five pages static, contact API dynamic. The placeholder is not a working credential; no email requests made.
- Sharp override pins `0.35.5` while installed Next.js requests `^0.35.6`.
- Contact had duplicate server entry points, incomplete server validation, no rate limit, and raw HTML interpolation in the API.
- Missing CSP/security headers, sitemap, robots metadata, canonical URLs, CI, and dependency update automation.
- Baseline mobile Lighthouse on `/`: 38 Performance, 90 Accessibility, 100 Best Practices, 91 SEO (LCP 57.0 s, TBT 7,520 ms, 11,140 KiB payload driven by a 10.9 MB PNG saved as `app/favicon.ico`).
- Six `/projects` cards referenced missing image filenames in `public/`, causing 404 console errors.

## Decision references

Official documentation inspected during implementation:

- https://nextjs.org/docs/app/guides/content-security-policy — nonces require dynamic rendering; static-compatible CSP allows inline framework scripts. Avoid experimental SRI and a custom build-hash pipeline.
- https://nextjs.org/docs/app/getting-started/fonts — `next/font` self-hosts fonts and removes browser requests to Google.
- https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting-sdk — native distributed per-region limits, SDK request handling and timeouts.
- https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting — fixed windows available on all plans; Hobby has one rate-limit rule, with a maximum 10-minute window. Account activation and pricing review are manual.
- https://resend.com/docs/api-reference/emails/send-email — native HTTPS API, text body, reply-to and fixed sender/recipient.
- https://docs.github.com/en/actions/reference/security/secure-use — least privilege, full commit pins and avoiding privileged untrusted-PR execution.
- https://motion.dev/docs/react-reduce-bundle-size — `m`/`LazyMotion` feature loading; this installed Motion version uses `domMax` for layout transitions.

## Implemented controls

- **Contact security & API consolidation**: One `POST /api/contact` handler (`lib/contact.ts` + `app/api/contact/route.ts`) replaces the duplicate server action (`lib/email.ts`, `components/ui/email-template.tsx`). Enforces strict Zod validation (`lib/schemas.ts`, with `z.config({ jitless: true })` so client validation triggers zero CSP violations), trimmed email/name fields, a 24 KB streamed-body cap, origin and `Sec-Fetch-Site` / `Content-Type` checks, a hidden honeypot field, native Vercel Firewall rate limiting (5 requests / 600 s when configured), fixed recipient/sender, plain-text Resend delivery with an 8 s timeout, `Cache-Control: no-store`, and generic error responses. Missing configuration/rules and rate-limit failures fail closed (503); local and preview delivery is disabled. No API key is needed to build.
- **Security headers & surface minimization**: Added `Content-Security-Policy` (same-origin resources, `object-src 'none'`, `base-uri 'none'`, `form-action 'self'`, `frame-src 'none'`, `frame-ancestors 'none'`, `script-src-attr 'none'`, production `upgrade-insecure-requests`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Strict-Transport-Security: max-age=31536000`, `poweredByHeader: false`, and preview `X-Robots-Tag: noindex, nofollow`. CSP intentionally retains `'unsafe-inline'` for scripts/styles so all portfolio pages stay statically cached on Vercel CDN; this tradeoff may cap SecurityHeaders.com CSP sub-scoring unless strict nonces/dynamic rendering are chosen later.
- **Dependencies & configuration**: Removed `resend` SDK, `framer-motion` duplicate, `mini-svg-data-uri`, `@tailwindcss/line-clamp`, `lucide-react`, `tailwindcss-animate`, obsolete `.eslintrc.json`, empty `Education.tsx` / `Qualifications.tsx`, and unused template CSS/Tailwind rules. Compatible transitive overrides resolve all `npm audit` findings; `sharp` follows Next.js's range (`0.35.6`). Added `.env.example`, `.nvmrc` (Node 22), and `vercel.json` (`installCommand: "npm ci"`).
- **Performance, assets & SEO**: Replaced the 10.9 MB `app/favicon.ico` with a 3.2 KB 48x48 `app/icon.png`, added `app/opengraph-image.tsx`, self-hosted `Inter` via `next/font/google`, enabled `avif`/`webp` formats in `next.config.ts`, scoped `LazyMotion` (`domMax`) only to `/` and `/projects`, added `fetchPriority="high"` to the `/projects` LCP card image, and added six dark-mode architectural schematic PNGs for the previously missing `/projects` thumbnails (`mario-rl.png`, `autoresearch-os.png`, `hermes-md.png`, `cpp-data-structures.png`, `c-memory-pointers.png`, `mips-assembly.png`). Added canonical URLs, `app/robots.ts`, `app/sitemap.ts`, and Person JSON-LD for `https://www.alexandrucojescu.com`.
- **Accessibility (WCAG 2.2 AA)**: Preserved visual design while adding skip-to-content link, mobile menu Escape/focus restoration, Escape closing for project modals, `prefers-reduced-motion` support, semantic heading hierarchy across all pages, high-contrast `--destructive` error states, and safe `mailto:` link behavior. Per owner preference, the Hero card (`Hero.tsx`), marquee section (`MarqueeSec.tsx`, without a pause toggle button), and project card/modal interact UI (`Projects.tsx` `AnimatePresence` + `layoutId` + outside-click modal) retain their original pre-hardening interactive behavior.
- **CI & repository security**: Added pinned-SHA GitHub Actions workflows (`.github/workflows/verify.yml` for `npm ci`, `npm audit --audit-level=low`, `lint`, `typecheck`, `test`, `build`, lockfile check, and Gitleaks secret scan; `.github/workflows/codeql.yml` for JS/TS CodeQL) and `.github/dependabot.yml`.

## Local verification results (after final code changes)

- `npm ci`: 0 vulnerabilities across 421 audited packages (`460` total dependency tree nodes incl. optional/peer).
- `npm run lint` (`eslint . --max-warnings=0`): 0 errors, 0 warnings.
- `npm run typecheck` (`next typegen && tsc --noEmit`): passes.
- `npm test`: 16/16 tests pass in `tests/contact.test.mjs` (unit + endpoint adapter tests using stubs; zero emails sent).
- `npm run build`: succeeds without secrets; all 12 static entries prerendered (`○`), only `/api/contact` dynamic (`ƒ`).
- Local Gitleaks (`gitleaks git` over 44 commits + `gitleaks dir` over repo files): 0 leaks found.
- Live server (`next start`, `http://127.0.0.1:3102`) checks:
  - All routes (`/`, `/about`, `/projects`, `/qualifications`, `/contact`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/icon.png`) return HTTP 200 with expected security headers.
  - `POST /api/contact`: same-origin valid returns `503` in local mode (`Cache-Control: no-store`); cross-origin returns `403`; wrong content-type returns `415`; invalid JSON returns `400`; honeypot returns `200` without sending; `GET` returns `405`.
  - Headless Chrome + `axe-core` (WCAG 2.0/2.1/2.2 A/AA): 0 violations, 0 console errors, 0 page errors, and 0 failed network requests across `/`, `/about`, `/projects`, `/qualifications`, and `/contact` (`/` and `/projects` re-verified after restoring original Hero, Marquee, and Projects interactions).
- Lighthouse v13.0.1 (`http://127.0.0.1:3102`):
  - `/` — Desktop: `100 / 100 / 100 / 100`; Mobile: `93 / 100 / 100 / 100` (Perf / A11y / BP / SEO, 3.2 s LCP)
  - `/about` — Desktop: `100 / 100 / 100 / 100`; Mobile: `98 / 100 / 100 / 100`
  - `/projects` — Desktop: `100 / 100 / 100 / 100`; Mobile: `92 / 100 / 100 / 100` (3.4 s LCP)
  - `/qualifications` — Desktop: `100 / 100 / 100 / 100`; Mobile: `98 / 100 / 100 / 100`
  - `/contact` — Desktop: `100 / 100 / 100 / 100`; Mobile: `97 / 100 / 100 / 100`

## Checks requiring production deployment or manual account setup

- **Vercel Production environment variables**: Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `YOUR_EMAIL`, and `CONTACT_RATE_LIMIT_ID=portfolio-contact` in Vercel **Production only** (never Preview or `NEXT_PUBLIC_`). Verify sender domain SPF/DKIM/DMARC in Resend/DNS.
- **Vercel Firewall rule**: Create and publish the `@vercel/firewall` rate-limit rule (`portfolio-contact`, fixed window 5 requests / 600 s, client IP key, action 429) after reviewing plan pricing/limits.
- **Vercel Domains & Protection**: Attach `www.alexandrucojescu.com` as production domain, set permanent redirect from `alexandrucojescu.com` to `www.alexandrucojescu.com`, and enable Vercel Deployment Protection on Previews.
- **GitHub settings**: Enable Dependabot alerts/security updates, GitHub secret scanning + push protection, branch protection on `main` requiring `Verify` and `CodeQL` status checks + review; review Gitleaks Action licensing if the repo becomes private under a paid organization.
- **External scans after deployment**: SecurityHeaders.com and SSL Labs (`www.alexandrucojescu.com`) can only be measured against the deployed Vercel origin.
