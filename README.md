# Alexandru Cojescu — Portfolio

Next.js App Router, React, Tailwind CSS and Motion, deployed on Vercel.
Canonical URL: https://www.alexandrucojescu.com.

## Development

Use the latest Node.js 22 LTS (`nvm use`), then:

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

All portfolio pages, metadata and social images are statically generated. Only
`POST /api/contact` is dynamic. Builds require no secrets. Tests use fake delivery
and rate-limit functions and never send email. Local and Preview submissions
return a service-unavailable message with the existing email contact as fallback.

## Production contact setup

Copy the variable names from `.env.example` into **Vercel Production only**.
Use a sending-only Resend key restricted to the verified sender domain, a verified
`RESEND_FROM_EMAIL`, and your fixed recipient `YOUR_EMAIL`. Do not put credentials
in `NEXT_PUBLIC_` variables, repository files, Preview, or GitHub Actions.

In Vercel Firewall, create a rule with condition `@vercel/firewall`, rate-limit ID
`portfolio-contact`, fixed window **5 requests / 600 seconds**, client-IP key,
and **429** action. Review the plan's pricing before activation, publish the rule,
and set `CONTACT_RATE_LIMIT_ID=portfolio-contact`. Do not add filters that exclude
contact requests. Counters are distributed per region, not globally shared.

The endpoint fails closed if settings are missing, the rule is missing, or the
rate-limit service fails. It accepts only same-origin JSON, validates all fields,
limits streamed request bodies, traps a hidden spam field, and sends plain text
through Resend with an eight-second timeout. Errors never expose provider data.
The honeypot and IP rate limit reduce spam; they cannot eliminate distributed abuse.

## Deployment and account security

- Keep Node.js 22 LTS, framework detection, `npm ci`, and the committed lockfile.
- Add `www.alexandrucojescu.com` as the production domain. Configure the apex domain
  to redirect permanently to www in Vercel Domains. Vercel handles HTTP-to-HTTPS.
- Keep framework cache defaults: static pages and hashed assets stay CDN-cacheable;
  contact responses use `Cache-Control: no-store`. Do not cache API responses globally.
- Enable Vercel Deployment Protection for previews and verify preview noindex headers.
- Limit GitHub/Vercel deployment access, require MFA, and review integrations and tokens.
- Enable GitHub Dependabot alerts/security updates, native secret scanning and push
  protection. Require Verify and CodeQL checks plus review before merging to main.
- Workflows use pinned action commits, minimal token permissions, no deployment
  credentials, and no `pull_request_target`. Gitleaks scans secrets in CI (free for
  this public repository); review licensing if moving it to a private organization.
- Check sender SPF/DKIM/DMARC in the email provider/domain account before delivery testing.

CSP follows Next.js's static-compatible guidance: same-origin resources, no frames,
objects, external scripts or production eval. Inline framework scripts and Motion
styles remain allowed. Per-request nonces would disable static page caching; this
tradeoff is intentional. HSTS is one year, without subdomain/preload commitments.

See [the hardening report](docs/HARDENING.md) for measured results and remaining checks.
